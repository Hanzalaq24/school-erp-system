import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ChatMessage {
  id: number;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
  avatar?: string;
}

export interface ChatUser {
  id: number;
  name: string;
  avatar: string;
  status: 'online' | 'offline';
  lastMessage: string;
  time: string;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private chatUsers$ = new BehaviorSubject<ChatUser[]>([
    { id: 1, name: 'Marvin McKinney', avatar: 'assets/images/thumbs/avatar-img1.png', status: 'online', lastMessage: 'See you tomorrow!', time: '10:30 AM' },
    { id: 2, name: 'Kathryn Murphy', avatar: 'assets/images/thumbs/avatar-img2.png', status: 'online', lastMessage: 'Did you check the report?', time: 'Yesterday' },
    { id: 3, name: 'Floyd Miles', avatar: 'assets/images/thumbs/avatar-img3.png', status: 'offline', lastMessage: 'Thanks!', time: '2 days ago' },
  ]);

  private messages$ = new BehaviorSubject<ChatMessage[]>([
    { id: 1, sender: 'Marvin McKinney', text: 'Hello! How are you?', time: '10:00 AM', isMe: false, avatar: 'assets/images/thumbs/avatar-img1.png' },
    { id: 2, sender: 'Me', text: "I'm good, thanks! And you?", time: '10:01 AM', isMe: true },
    { id: 3, sender: 'Marvin McKinney', text: 'Great! See you tomorrow!', time: '10:30 AM', isMe: false, avatar: 'assets/images/thumbs/avatar-img1.png' },
  ]);

  getChatUsers(): Observable<ChatUser[]> {
    return this.chatUsers$.asObservable();
  }

  getMessages(): Observable<ChatMessage[]> {
    return this.messages$.asObservable();
  }

  sendMessage(text: string) {
    const newMessage: ChatMessage = {
      id: this.messages$.value.length + 1,
      sender: 'Me',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    this.messages$.next([...this.messages$.value, newMessage]);
  }
}
