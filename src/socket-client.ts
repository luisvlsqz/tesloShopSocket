import { Manager, Socket } from "socket.io-client";

let socket: Socket;

export const connectToServer = ( jwtToken: string ) => {
  
    const manager = new Manager("http://localhost:3000/socket.io/socket.io.js", {
        extraHeaders: {
            hola: 'mundo',
            authentication: jwtToken
        }
    });

    socket?.removeAllListeners();
    
    socket = manager.socket("/");
    
    addListener();

    console.log(socket);

};

const addListener = () => {

    const clientsUl = document.querySelector('#clients-ul')!;
    const messageForm = document.querySelector<HTMLFormElement>('#message-form')!;
    const messageInput = document.querySelector<HTMLInputElement>('#message-input')!;
    const messagesUl = document.querySelector('#messages-ul')!;
    const serverStatusLabel = document.querySelector<HTMLSpanElement>('#serverStatus')!;

    socket.on("connect", () => {
        serverStatusLabel.textContent = "Conectado";
    });

    socket.on("disconnect", () => {
        serverStatusLabel.textContent = "Desconectado";
    });

    socket.on("clients-updated", ({ conectados }: { conectados: string[] }) => {
        console.log(conectados);
        let clientsHtml = '';   
        conectados.forEach(clientId => {
            clientsHtml += `<li>${clientId}</li>`;
        });
        clientsUl.innerHTML = clientsHtml;
    });

    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (messageInput.value.trim().length <= 0) return;

        socket.emit('message-from-client', { id: 'YO!!', message: messageInput.value });

        messageInput.value = '';

        console.log('Mensaje enviado al servidor');
    });

    socket.on('message-from-server', ( payload: { fullName: string, message: string }) => {
/*         console.log('Mensaje recibido del servidor:', payload);
        const newMessage = document.createElement('li');
        newMessage.textContent = `${payload.fullName}: ${payload.message}`;
        messagesUl.appendChild(newMessage); */
        const newMessage = `
        <li>
            <strong>${payload.fullName}:</strong> 
            <span>${payload.message}</span>
        </li>`;
        const li = document.createElement('li');
        li.innerHTML = newMessage;
        messagesUl.appendChild(li);
    });
}