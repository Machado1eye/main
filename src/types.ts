/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Book {
  title: string;
  author: string;
  period: string;
  language: string;
  description: string;
  rarity: "Comum" | "Raro" | "Manuscrito Oculto" | "Proibido" | "Selo Rompido";
}

export interface Chamber {
  id: string;
  name: string;
  icon: string; // Name of Lucide icon
  description: string;
  previewContent: string;
  books: Book[];
}

export interface Topic {
  name: string;
  chamberId: string;
}

export interface RitualProgress {
  step: "warning" | "intention" | "forging" | "ready";
  userName: string;
  userEmail: string;
  userIntention: string;
  generatedKey: string;
  affinityChamber: string;
}
