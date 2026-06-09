import './style.css'
import { connectToServer } from './socket-client.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div>

  <h1>Websocket - Client</h1>

  <input type="text" id="jwtToken" placeholder="Enter your JWT token..." />
  <button id="connectBtn">Connect</button>

  <br/>

  <span id="serverStatus">offline</span>

  <ul id="clients-ul"></ul>

  <form id="message-form">
    <input type="text" id="message-input" placeholder="Enter a message..." />
    
  </form>

  <h3>Messages</h3>

  <ul id="messages-ul"></ul>

  </div>
`
//connectToServer();

const jwtTokenInput = document.querySelector<HTMLInputElement>('#jwtToken')!;
const connectBtn = document.querySelector<HTMLButtonElement>('#connectBtn')!;

connectBtn.addEventListener('click', () => {

  if ( jwtTokenInput.value.trim().length <= 0 ) {
    alert('Please enter a JWT token to connect.');
    return;
   }
  connectToServer( jwtTokenInput.value.trim() );

});