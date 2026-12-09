import type { Component } from "./Component.ts";

export interface Computer {
  getDescription(): string;
  getPrice(): number;
  getPerformance(): number;
  getComponents(): Component[];
}
