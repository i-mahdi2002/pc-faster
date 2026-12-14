import {
  Gamepad2, Cpu, CircuitBoard, MemoryStick, HardDrive, Fan, Box, Zap, Monitor, Mouse, Keyboard, Headphones,
  LayoutGrid, Mic, Wrench, Gauge, SlidersHorizontal, BarChart3, Headset, ShieldCheck, BadgeCheck, LifeBuoy,
  MessagesSquare, Truck, Camera, Play, Send, MessageCircle, MonitorPlay, type LucideIcon,
} from "lucide-react";

/** Icon names stored in data → lucide components. Unknown names fall back to Box. */
const map: Record<string, LucideIcon> = {
  "gamepad-2": Gamepad2, cpu: Cpu, gpu: MonitorPlay, "circuit-board": CircuitBoard, "memory-stick": MemoryStick,
  "hard-drive": HardDrive, fan: Fan, box: Box, zap: Zap, monitor: Monitor, mouse: Mouse, keyboard: Keyboard,
  headphones: Headphones, "layout-grid": LayoutGrid, mic: Mic, wrench: Wrench, gauge: Gauge, sliders: SlidersHorizontal,
  "bar-chart": BarChart3, headset: Headset, "shield-check": ShieldCheck, "badge-check": BadgeCheck, "life-buoy": LifeBuoy,
  "messages-square": MessagesSquare, truck: Truck, instagram: Camera, youtube: Play, send: Send, "message-circle": MessageCircle,
};
export function Icon({ name, ...p }: { name?: string; size?: number; className?: string; strokeWidth?: number }) {
  const C = map[name ?? ""] ?? Box;
  return <C {...p} />;
}
