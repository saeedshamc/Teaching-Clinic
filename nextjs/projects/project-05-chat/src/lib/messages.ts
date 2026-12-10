export interface Message {
  id: number;
  author: string;
  text: string;
  at: string;
}

// store در حافظه — در production از DB یا Redis استفاده کنید
const messages: Message[] = [
  { id: 1, author: "سارا", text: "سلام! چطورید؟", at: new Date().toISOString() },
  { id: 2, author: "علی", text: "ممنون، خوبم! شما چطور؟", at: new Date().toISOString() },
];
let nextId = 3;

export function getMessages(): Message[] {
  return messages;
}

export function addMessage(author: string, text: string): Message {
  const msg: Message = { id: nextId++, author, text, at: new Date().toISOString() };
  messages.push(msg);
  return msg;
}
