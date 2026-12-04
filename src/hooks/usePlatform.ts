import useData from "./useData";
import type { Platform } from "./useGame";

const usePlatform = () => useData<Platform>("/platforms/lists/parents");

export default usePlatform;
