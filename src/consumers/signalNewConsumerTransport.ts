import { Socket } from "socket.io-client";
import { alertThrough, attachTransportRecovery } from './transportRecovery';
import { attachRelayFallback, showNetworkBlocked, transportOptionsWithRelay } from './relayFallback';
import { ReorderStreamsParameters, ReorderStreamsType, ConnectRecvTransportType,
   ConnectRecvTransportParameters, CreateWebRTCTransportResponse } from "../types/types";
import type { Device, DtlsParameters  } from 'mediasoup-client/types';

export interface SignalNewConsumerTransportParameters extends ReorderStreamsParameters, ConnectRecvTransportParameters {
  device: Device | null;
  consumingTransports: string[];
  lock_screen: boolean;
  updateConsumingTransports: (transports: string[]) => void;
  connectRecvTransport: ConnectRecvTransportType;
  reorderStreams: ReorderStreamsType;
  getUpdatedAllParams: () => SignalNewConsumerTransportParameters;
  [key: string]: any;
}

export interface SignalNewConsumerTransportOptions {
  remoteProducerId: string;
  islevel: string;
  nsock: Socket;
  parameters: SignalNewConsumerTransportParameters;
}

// Export the type definition for the function
export type SignalNewConsumerTransportType = (options: SignalNewConsumerTransportOptions) => Promise<string[] | void>;

/**
 * Signals the creation of a new consumer transport.
 * 
 * @param {SignalNewConsumerTransportOptions} options - The options for signaling a new consumer transport.
 * @param {string} options.remoteProducerId - The ID of the remote producer.
 * @param {string} options.islevel - Indicates the level of the consumer.
 * @param {Socket} options.nsock - The socket instance for communication.
 * @param {SignalNewConsumerTransportParameters} options.parameters - The parameters for the transport.
 * 
 * @returns {Promise<string[] | void>} A promise that resolves to an array of consuming transports or void.
 * 
 * @throws Will throw an error if the signaling process fails.
 * 
 * @example
 * const options = {
 *   remoteProducerId: 'producer-id',
 *   islevel: '1',
 *   nsock: socketInstance,
 *   parameters: {
 *     device: mediaDevice,
 *     consumingTransports: [],
 *     lock_screen: false,
 *     updateConsumingTransports: updateFunction,
 *     connectRecvTransport: connectFunction,
 *     reorderStreams: reorderFunction,
 *     getUpdatedAllParams: getUpdatedParamsFunction,
 *   },
 * };
 * 
 * signalNewConsumerTransport(options)
 *   .then(consumingTransports => {
 *     console.log('Consuming Transports:', consumingTransports);
 *   })
 *   .catch(error => {
 *     console.error('Error signaling new consumer transport:', error);
 *   });
 */

export const signalNewConsumerTransport = async ({
  remoteProducerId,
  islevel,
  nsock,
  parameters,
}: SignalNewConsumerTransportOptions): Promise<string[] | void> => {
  try {
    let {
      device,
      consumingTransports,
      lock_screen,
      updateConsumingTransports,
      connectRecvTransport,
      reorderStreams,
    } = parameters;

    // Get updated parameters
    const updatedParams = parameters.getUpdatedAllParams();
    device = updatedParams.device;
    consumingTransports = updatedParams.consumingTransports;

    // Check if already consuming
    if (consumingTransports.includes(remoteProducerId)) {
      return consumingTransports;
    }

    // Add remote producer ID to consumingTransports array
    consumingTransports.push(remoteProducerId);
    updateConsumingTransports(consumingTransports);

    // Emit createWebRtcTransport event to signal a new consumer
    nsock.emit(
      "createWebRtcTransport",
      { consumer: true, islevel },
      async ({ params, ...relayOffer }: { params: CreateWebRTCTransportResponse; [key: string]: any }) => {
        if (params.error) {
          // Handle error
          return;
        }

        try {
          // Create a new receiving transport using the received parameters
          // turn-relay-v1: TURN credentials, when the server offers them, come beside params.
          const consumerTransport = device!.createRecvTransport(transportOptionsWithRelay(params, relayOffer, device));

          // Handle 'connect' event for the consumer transport
          consumerTransport.on(
            "connect",
            async (
              { dtlsParameters }: { dtlsParameters: DtlsParameters },
              callback: () => void,
              errback: (error: any) => void
            ) => {
              try {
                // Emit transport-recv-connect event to signal connection
                nsock.emit("transport-recv-connect", {
                  dtlsParameters,
                  serverConsumerTransportId: params.id,
                });
                callback();
              } catch (error) {
                errback(error);
              }
            }
          );

          // turn-relay-v1: relay restart if ICE stays stuck (registered first; recovery handles disconnected/failed).
          attachRelayFallback(consumerTransport, nsock, relayOffer, {
            direction: 'recv', onBlocked: () => showNetworkBlocked(parameters, nsock) });

          // Listen for connection state change
          attachTransportRecovery(consumerTransport, nsock, (reason) => {
            const live: any = parameters.getCurrentParams?.() ?? parameters.getUpdatedAllParams?.() ?? parameters;
            live.updateConsumingTransports?.((live.consumingTransports || []).filter((id: string) => id !== remoteProducerId));
            live.updateConsumerTransports?.((live.consumerTransports || []).filter((entry: any) => entry.consumerTransport !== consumerTransport));
            // 'gone': the server already closed this transport (the remote producer left), so
            // there is nothing to restore and no alert to show; only clean up locally.
            if (reason !== 'gone') {
              live.showAlert?.({ message: 'A remote media connection could not recover. Rejoin to restore it.', type: 'danger', duration: 10000 });
            }
            void Promise.resolve(reorderStreams({ add: Boolean(lock_screen), parameters })).catch(() => {});
          }, alertThrough(parameters));

          // Connect the receiving transport
          await connectRecvTransport({
            consumerTransport,
            remoteProducerId,
            serverConsumerTransportId: params.id,
            nsock,
            parameters,
          });
        } catch (error) {
          console.log(error, "createRecvTransport error");
          // Handle error
          return;
        }
      }
    );
  } catch (error) {
    console.log(error, "signalNewConsumerTransport error");
    // Handle error
    return;
  }
};
