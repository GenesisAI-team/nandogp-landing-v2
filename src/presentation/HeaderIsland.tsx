import Header from "../components/Header";
import IslandBoundary from "./IslandBoundary";

export default function HeaderIsland({ home }: { home?: boolean }) {
  return (
    <IslandBoundary>
      <Header home={home} />
    </IslandBoundary>
  );
}
