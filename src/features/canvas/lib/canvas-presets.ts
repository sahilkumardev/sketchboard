import type { convertToExcalidrawElements } from "@excalidraw/excalidraw"
import type { CSSProperties } from "react"

import type { CanvasTheme, SketchPreset } from "@/generated/client"

export type ExcalidrawElementSkeletonList = Parameters<
  typeof convertToExcalidrawElements
>[0]

export function getCanvasSurfaceStyle(canvasTheme: CanvasTheme): CSSProperties {
  switch (canvasTheme) {
    case "DOT":
      return {
        backgroundColor: "var(--paper)",
        backgroundImage:
          "radial-gradient(var(--border) 1.25px, transparent 1.25px)",
        backgroundSize: "20px 20px",
      }
    case "GRID":
      return {
        backgroundColor: "var(--card)",
        backgroundImage:
          "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }
    case "CHALKBOARD":
      return {
        backgroundColor: "var(--chalkboard)",
        backgroundImage:
          "radial-gradient(rgba(230,239,234,0.14) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }
    case "PLAIN":
      return {
        backgroundColor: "var(--card)",
      }
  }
}

export function getExcalidrawColorScheme(
  canvasTheme: CanvasTheme
): "light" | "dark" {
  return canvasTheme === "CHALKBOARD" ? "dark" : "light"
}

export function buildStarterPresetSkeletons(
  preset: SketchPreset,
  canvasTheme: CanvasTheme
): ExcalidrawElementSkeletonList {
  const isChalkboard = canvasTheme === "CHALKBOARD"
  const primaryStroke = isChalkboard ? "#E6EFEA" : "#171717"
  const accentStroke = isChalkboard ? "#F2C57C" : "#B84A39"
  const cardFill = isChalkboard ? "#284B41" : "#FFFFFF"
  const accentFill = isChalkboard ? "#355C50" : "#FDF3F1"

  switch (preset) {
    case "BLANK":
      return []

    case "ARCHITECTURE":
      return [
        {
          type: "rectangle",
          x: 80,
          y: 180,
          width: 170,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Client App" },
        },
        {
          type: "rectangle",
          x: 340,
          y: 180,
          width: 180,
          height: 80,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "API Gateway" },
        },
        {
          type: "rectangle",
          x: 610,
          y: 90,
          width: 180,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Postgres DB" },
        },
        {
          type: "rectangle",
          x: 610,
          y: 270,
          width: 180,
          height: 80,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Worker Queue" },
        },
        {
          type: "arrow",
          x: 254,
          y: 220,
          width: 82,
          height: 0,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 524,
          y: 205,
          width: 82,
          height: -65,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 524,
          y: 235,
          width: 82,
          height: 65,
          strokeColor: primaryStroke,
        },
      ]

    case "WIREFRAME":
      return [
        {
          type: "rectangle",
          x: 120,
          y: 80,
          width: 480,
          height: 340,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
        },
        {
          type: "rectangle",
          x: 120,
          y: 80,
          width: 480,
          height: 48,
          strokeColor: primaryStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Navigation Bar" },
        },
        {
          type: "rectangle",
          x: 148,
          y: 152,
          width: 240,
          height: 150,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Primary Content" },
        },
        {
          type: "rectangle",
          x: 412,
          y: 152,
          width: 160,
          height: 150,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Inspector" },
        },
        {
          type: "rectangle",
          x: 148,
          y: 332,
          width: 140,
          height: 44,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Primary CTA" },
        },
      ]

    case "FLOWCHART":
      return [
        {
          type: "ellipse",
          x: 280,
          y: 60,
          width: 160,
          height: 64,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Start" },
        },
        {
          type: "diamond",
          x: 270,
          y: 185,
          width: 180,
          height: 110,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Condition?" },
        },
        {
          type: "rectangle",
          x: 90,
          y: 350,
          width: 170,
          height: 70,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Branch A" },
        },
        {
          type: "rectangle",
          x: 460,
          y: 350,
          width: 170,
          height: 70,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Branch B" },
        },
        {
          type: "arrow",
          x: 360,
          y: 128,
          width: 0,
          height: 52,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 266,
          y: 240,
          width: -90,
          height: 104,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 454,
          y: 240,
          width: 90,
          height: 104,
          strokeColor: primaryStroke,
        },
      ]

    case "MINDMAP":
      return [
        {
          type: "rectangle",
          x: 310,
          y: 190,
          width: 190,
          height: 76,
          strokeColor: accentStroke,
          backgroundColor: accentFill,
          fillStyle: "solid",
          label: { text: "Central Idea" },
        },
        {
          type: "rectangle",
          x: 70,
          y: 90,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 1" },
        },
        {
          type: "rectangle",
          x: 70,
          y: 310,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 2" },
        },
        {
          type: "rectangle",
          x: 590,
          y: 90,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 3" },
        },
        {
          type: "rectangle",
          x: 590,
          y: 310,
          width: 150,
          height: 60,
          strokeColor: primaryStroke,
          backgroundColor: cardFill,
          fillStyle: "solid",
          label: { text: "Topic 4" },
        },
        {
          type: "arrow",
          x: 306,
          y: 215,
          width: -82,
          height: -85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 306,
          y: 245,
          width: -82,
          height: 85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 504,
          y: 215,
          width: 82,
          height: -85,
          strokeColor: primaryStroke,
        },
        {
          type: "arrow",
          x: 504,
          y: 245,
          width: 82,
          height: 85,
          strokeColor: primaryStroke,
        },
      ]
  }
}
