import { MUSCLE_GROUPS } from "./muscleConstants.js";
import absImg from "../assets/images/abs.png";
import armImg from "../assets/images/arm.png";
import backImg from "../assets/images/back.png";
import chestImg from "../assets/images/chest.png";
import glutesImg from "../assets/images/glutes.png";
import legImg from "../assets/images/leg.png";
import shouldersImg from "../assets/images/shoulders.png";

export const BODY_PARTS = [
  { key: "arms", label: "Arms", image: armImg, muscleId: MUSCLE_GROUPS.BICEPS },
  { key: "chest", label: "Chest", image: chestImg, muscleId: MUSCLE_GROUPS.CHEST },
  { key: "back", label: "Back", image: backImg, muscleId: MUSCLE_GROUPS.LATS },
  { key: "legs", label: "Legs", image: legImg, muscleId: MUSCLE_GROUPS.QUADS },
  { key: "shoulders", label: "Shoulders", image: shouldersImg, muscleId: MUSCLE_GROUPS.SHOULDERS },
  { key: "abs", label: "Abs", image: absImg, muscleId: MUSCLE_GROUPS.ABS },
  { key: "glutes", label: "Glutes", image: glutesImg, muscleId: MUSCLE_GROUPS.GLUTES },
];
