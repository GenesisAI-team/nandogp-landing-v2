import Header, { type HeaderProps } from "../components/Header";
import IslandBoundary from "./IslandBoundary";

export default function HeaderIsland({ links }: HeaderProps) {
  return (
    <IslandBoundary>
      <Header links={links} />
    </IslandBoundary>
  );
}
