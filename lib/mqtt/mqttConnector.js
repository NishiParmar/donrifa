import { MQTT_HOST, MQTT_PORT, MQTT_CHANNEL } from "../config";
import { getCookie } from "../../lib/session";




export const MQTTConnector = () => {
    // Create a client instance: Broker, Port, Websocket Path, Client ID						 
    let client = new Paho.MQTT.Client(`wss://${MQTT_HOST}:${MQTT_PORT}/mqtt`, "clielllntId");


    // console.log("aaa", client);

    connectClient();

    function connectClient() {
        // Connect the client, with a Username and Password	
        client.connect({
            onSuccess: onConnect,
            userName: "shoppdVernMq",
            password: "MvYt2hzTxwBU6eyj",
            keepAliveInterval: 10,
            mqttVersion: 3,
            useSSL: true
        });
    }


    // set callback handlers
    client.onConnectionLost = function (responseObject) {
        // if (!client.isConnected()) {
        //     connectClient();
        // }
        console.log("Connection Lost: " + responseObject.errorMessage);
    }

    // Called when the connection is made
    function onConnect() {

        console.log("MQTT Connected!", client.isConnected());

        // subscribeChannel();
        let subscribeOptions = {
            qos: 2,  // QoS
            invocationContext: { foo: true },  // Passed to success / failure callback
            onSuccess: onSuccessCallback,
            onFailure: onFailureCallback,
            // timeout: 10
        };

        subscribeChannel(getCookie(MQTT_CHANNEL), subscribeOptions);

    }

    function onSuccessCallback(data) {
        console.log("MQTT onSuccessCallback Subscribe", data);
    }

    function onFailureCallback() {
        console.log("MQTT onFailureCallback");
    }

    function subscribeChannel(channel, subscribeOptions) {
        client.subscribe(channel, subscribeOptions);
    }


    client.onMessageArrived = function (message) {
        console.log("MQTT Message Arrived: ", message.payloadString);
        console.log("MQTT Topic:     ", message.destinationName);
        console.log("MQTT  QoS:       ", message.qos);
        console.log("MQTT Retained:  ", message.retained);
        // Read Only, set if message might be a duplicate sent from broker
        console.log("MQTT  Duplicate: ", message.duplicate);
    }

}