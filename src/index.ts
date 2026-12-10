import {
  HyperspeedDataImage,
  HyperspeedDataImageGallery,
  HyperspeedDataJSON,
  HyperspeedDataCustomJSON,
  HyperspeedCollection,
  collectionCount,
  HyperspeedContent,
  HyperspeedContentPagination,
  HyperspeedContentSingle,
} from "./types/common.js";
import { MessagePayload, MessageResponse } from "./lib/messages.js";
import { CommentPayload } from "./lib/comments.js";
import { HyperspeedV3 } from "./lib/hyperspeed.js";
import { HyperspeedV2 } from "./lib/hyperspeed.js";
export { HyperspeedV2 };
export default HyperspeedV3;
export type {
  HyperspeedDataImage,
  CommentPayload,
  HyperspeedDataImageGallery,
  HyperspeedDataJSON,
  HyperspeedDataCustomJSON,
  HyperspeedCollection,
  collectionCount,
  HyperspeedContent,
  HyperspeedContentPagination,
  MessagePayload,
  MessageResponse,
  HyperspeedContentSingle,
};
