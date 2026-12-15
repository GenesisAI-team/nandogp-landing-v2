import { Component, type ReactNode } from "react";
import { observability } from "../infrastructure/browser-observability";

export default class IslandBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    observability.report("island-render-failed");
  }

  render() {
    if (this.state.failed) {
      return (
        <p role="alert" className="p-4 text-center">
          Esta sección no está disponible. Puedes llamar al{" "}
          <a href="tel:+34605474930">605 47 49 30</a>.
        </p>
      );
    }
    return this.props.children;
  }
}
