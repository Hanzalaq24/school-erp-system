import { IconifyIconComponent } from '../shared/components/icon/iconify-icon';
import { Component, ViewEncapsulation, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { Breadcrumb } from '../layouts';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';

export interface ChatUser {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  status: 'online' | 'offline';
}

export interface ChatMessage {
  userId: number;
  text: string;
  time: string;
  isMe: boolean;
  whatsappStatus?: 'sending' | 'sent' | 'delivered' | 'failed';
  whatsappError?: string;
}

export interface WhatsAppConfig {
  enabled: boolean;
  provider: 'openwa' | 'meta' | 'twilio' | 'simulation';
  openwaUrl: string;
  openwaSessionId: string;
  openwaApiKey: string;
  metaPhoneId: string;
  metaToken: string;
  twilioSid: string;
  twilioToken: string;
  twilioSender: string;
  recipientNumber: string;
}

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [Breadcrumb, CommonModule, FormsModule, IconifyIconComponent],
  templateUrl: './message.html',
  styleUrl: './message.css',
  encapsulation: ViewEncapsulation.None,
})
export class Message implements OnInit {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  chatUsers: ChatUser[] = [
    { id: 1, name: 'Kathryn Murphy', avatar: 'assets/images/chat/2.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 8, status: 'online' },
    { id: 2, name: 'James Michael', avatar: 'assets/images/chat/3.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 8, status: 'online' },
    { id: 3, name: 'Russell Lucas', avatar: 'assets/images/chat/4.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 0, status: 'offline' },
    { id: 4, name: 'Caleb Bradley', avatar: 'assets/images/chat/5.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 0, status: 'offline' },
    { id: 5, name: 'Bobby Roy', avatar: 'assets/images/chat/6.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 2, status: 'online' },
    { id: 6, name: 'Vincent Liam', avatar: 'assets/images/chat/7.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 0, status: 'online' },
    { id: 7, name: 'Albert Wayne', avatar: 'assets/images/chat/9.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 0, status: 'online' },
    { id: 8, name: 'Elijah Willie', avatar: 'assets/images/chat/10.png', lastMessage: 'hey! there i\'m...', time: '12:30 PM', unreadCount: 1, status: 'offline' },
  ];

  activeUser: ChatUser;
  messages: ChatMessage[] = [
    { userId: 1, text: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.', time: '6:30 pm', isMe: false },
    { userId: 1, text: 'The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.', time: '6:32 pm', isMe: true },
    { userId: 1, text: 'Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text.', time: '6:35 pm', isMe: false },
  ];

  newMessage: string = '';

  // WhatsApp Integration Settings
  whatsappConfig: WhatsAppConfig = {
    enabled: false,
    provider: 'simulation',
    openwaUrl: 'http://localhost:2785',
    openwaSessionId: 'default',
    openwaApiKey: '',
    metaPhoneId: '',
    metaToken: '',
    twilioSid: '',
    twilioToken: '',
    twilioSender: 'whatsapp:+14155238886',
    recipientNumber: ''
  };

  isSettingsOpen = false;
  connectionLog = '';
  isTestingConnection = false;

  constructor() {
    this.activeUser = this.chatUsers[0]!;
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadConfig();
    }
  }

  loadConfig() {
    const saved = localStorage.getItem('whatsapp_config');
    if (saved) {
      try {
        this.whatsappConfig = { ...this.whatsappConfig, ...JSON.parse(saved) };
      } catch (e) {
        console.error('Error parsing whatsapp_config', e);
      }
    }
  }

  saveConfig() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('whatsapp_config', JSON.stringify(this.whatsappConfig));
      this.connectionLog = 'Configuration saved successfully.\n';
    }
  }

  toggleSettingsPanel() {
    this.isSettingsOpen = !this.isSettingsOpen;
  }

  selectUser(user: ChatUser) {
    this.activeUser = user;
    // For demo, we'll randomize some messages.
    this.messages = [
      { userId: user.id, text: `Hello, this is my first message to ${user.name}!`, time: '10:00 am', isMe: false },
      { userId: user.id, text: 'Hi! How can I help you today?', time: '10:05 am', isMe: true },
      { userId: user.id, text: `I noticed you're ${user.status}.`, time: '10:10 am', isMe: false },
    ];
  }

  sendMessage(event?: Event) {
    if (event) {
      event.preventDefault();
    }
    if (!this.newMessage.trim()) return;

    const currentText = this.newMessage;
    const msg: ChatMessage = {
      userId: this.activeUser.id,
      text: currentText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase(),
      isMe: true
    };

    if (this.whatsappConfig.enabled) {
      msg.whatsappStatus = 'sending';
      this.messages.push(msg);
      this.newMessage = '';
      this.sendWhatsAppMessage(msg);
    } else {
      this.messages.push(msg);
      this.newMessage = '';
    }
  }

  sendWhatsAppMessage(msg: ChatMessage) {
    if (this.whatsappConfig.provider === 'simulation') {
      setTimeout(() => {
        msg.whatsappStatus = 'sent';
        setTimeout(() => {
          msg.whatsappStatus = 'delivered';
          
          // Trigger simulated reply from the contact
          setTimeout(() => {
            const reply: ChatMessage = {
              userId: this.activeUser.id,
              text: `[WhatsApp Simulation] Received your message: "${msg.text}"!`,
              time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).toLowerCase(),
              isMe: false
            };
            this.messages.push(reply);
          }, 1200);
          
        }, 1000);
      }, 800);
      return;
    }

    let obs$;
    if (this.whatsappConfig.provider === 'openwa') {
      const url = `${this.whatsappConfig.openwaUrl}/api/sessions/${this.whatsappConfig.openwaSessionId}/messages`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'X-API-Key': this.whatsappConfig.openwaApiKey
      });
      let chatId = this.whatsappConfig.recipientNumber || '';
      if (chatId && !chatId.includes('@')) {
        chatId = `${chatId}@c.us`;
      }
      const body = {
        chatId: chatId,
        content: msg.text
      };
      obs$ = this.http.post(url, body, { headers });
    } else if (this.whatsappConfig.provider === 'meta') {
      const url = `https://graph.facebook.com/v18.0/${this.whatsappConfig.metaPhoneId}/messages`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.whatsappConfig.metaToken}`
      });
      const body = {
        messaging_product: 'whatsapp',
        to: this.whatsappConfig.recipientNumber,
        type: 'text',
        text: { body: msg.text }
      };
      obs$ = this.http.post(url, body, { headers });
    } else {
      // Twilio
      const url = `https://api.twilio.com/2010-04-01/Accounts/${this.whatsappConfig.twilioSid}/Messages.json`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + btoa(`${this.whatsappConfig.twilioSid}:${this.whatsappConfig.twilioToken}`)
      });
      const body = new URLSearchParams();
      body.set('To', `whatsapp:${this.whatsappConfig.recipientNumber}`);
      body.set('From', this.whatsappConfig.twilioSender);
      body.set('Body', msg.text);
      obs$ = this.http.post(url, body.toString(), { headers });
    }

    obs$.subscribe({
      next: () => {
        msg.whatsappStatus = 'delivered';
      },
      error: (err) => {
        msg.whatsappStatus = 'failed';
        msg.whatsappError = err.error ? JSON.stringify(err.error) : err.message;
      }
    });
  }

  testWhatsAppConnection() {
    this.connectionLog = 'Starting test connection...\n';
    this.isTestingConnection = true;

    const testText = 'Hello! This is a test connection message from Edudash Admin Dashboard.';

    if (this.whatsappConfig.provider === 'simulation') {
      setTimeout(() => {
        this.connectionLog += '[Simulation] Connection success!\n';
        this.connectionLog += '[Simulation] Test message sent successfully.\n';
        this.isTestingConnection = false;
      }, 1500);
      return;
    }

    if (!this.whatsappConfig.recipientNumber) {
      this.connectionLog += 'Error: Recipient Number/Chat ID is required to run test connection.\n';
      this.isTestingConnection = false;
      return;
    }

    this.connectionLog += `Provider: ${this.whatsappConfig.provider.toUpperCase()}\n`;

    let obs$;
    if (this.whatsappConfig.provider === 'openwa') {
      const url = `${this.whatsappConfig.openwaUrl}/api/sessions/${this.whatsappConfig.openwaSessionId}/messages`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'X-API-Key': this.whatsappConfig.openwaApiKey
      });
      let chatId = this.whatsappConfig.recipientNumber;
      if (!chatId.includes('@')) {
        chatId = `${chatId}@c.us`;
      }
      const body = {
        chatId: chatId,
        content: testText
      };
      this.connectionLog += `POST to: ${url}\nChat ID: ${chatId}\n`;
      obs$ = this.http.post(url, body, { headers });
    } else if (this.whatsappConfig.provider === 'meta') {
      const url = `https://graph.facebook.com/v18.0/${this.whatsappConfig.metaPhoneId}/messages`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.whatsappConfig.metaToken}`
      });
      const body = {
        messaging_product: 'whatsapp',
        to: this.whatsappConfig.recipientNumber,
        type: 'text',
        text: { body: testText }
      };
      this.connectionLog += `POST to: ${url}\nRecipient: ${this.whatsappConfig.recipientNumber}\n`;
      obs$ = this.http.post(url, body, { headers });
    } else {
      // Twilio
      const url = `https://api.twilio.com/2010-04-01/Accounts/${this.whatsappConfig.twilioSid}/Messages.json`;
      const headers = new HttpHeaders({
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': 'Basic ' + btoa(`${this.whatsappConfig.twilioSid}:${this.whatsappConfig.twilioToken}`)
      });
      const body = new URLSearchParams();
      body.set('To', `whatsapp:${this.whatsappConfig.recipientNumber}`);
      body.set('From', this.whatsappConfig.twilioSender);
      body.set('Body', testText);

      this.connectionLog += `POST to: ${url}\nFrom: ${this.whatsappConfig.twilioSender}\nTo: whatsapp:${this.whatsappConfig.recipientNumber}\n`;
      obs$ = this.http.post(url, body.toString(), { headers });
    }

    obs$.subscribe({
      next: (res) => {
        this.connectionLog += 'Connection response received:\n';
        this.connectionLog += JSON.stringify(res, null, 2) + '\n';
        this.connectionLog += 'Test connection SUCCESSFUL!\n';
        this.isTestingConnection = false;
      },
      error: (err) => {
        this.connectionLog += 'Connection test FAILED:\n';
        this.connectionLog += (err.error ? JSON.stringify(err.error, null, 2) : err.message) + '\n';
        this.isTestingConnection = false;
      }
    });
  }
}