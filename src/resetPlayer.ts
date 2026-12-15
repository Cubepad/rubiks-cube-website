import type { TwistyPlayer } from "cubing/twisty";

// Setting the timestamp alone doesn't stop a running animation, so pause first.
export function resetPlayer(player: TwistyPlayer) {
  player.pause();
  player.timestamp = "start";
}
