// src/hyperspeed.ts

import { Authors } from "./authors.js";
import { Collections } from "./collection.js";
import { Comment } from "./comments.js";
import { Contents } from "./content.js";
import { Messages } from "./messages.js";
import { Posts } from "./post.js";
import {
  AuthorsV3,
  CategoriesV3,
  CollectionsV3,
  CommentsV3,
  ContentV3,
  LinksV3,
  RedirectsV3,
} from "./v3/v3.js";

interface HyperspeedConfig {
  organization: number;
  api_key: string;
  baseURL?: string;
}

/**
 * HyperspeedV2 - API Version 2
 */
export class HyperspeedV2 {
  private api_key: string;
  private organization: number;

  collections: Collections;
  content: Contents;
  messages: Messages;
  comments: Comment;
  authors: Authors;
  posts: Posts;

  constructor(config: HyperspeedConfig) {
    this.api_key = config.api_key;
    this.organization = config.organization;

    this.collections = new Collections(this.api_key, this.organization);
    this.authors = new Authors(this.api_key, this.organization);
    this.content = new Contents(this.api_key, this.organization);
    this.messages = new Messages(this.api_key, this.organization);
    this.comments = new Comment(this.api_key, this.organization);
    this.posts = new Posts(this.api_key, this.organization);
  }
}

/**
 * HyperspeedV3 - API Version 3
 */
export class HyperspeedV3 {
  private api_key: string;
  private organization: number;

  collections: CollectionsV3;
  content: ContentV3;
  comments: CommentsV3;
  authors: AuthorsV3;
  categories: CategoriesV3;
  links: LinksV3;
  redirects: RedirectsV3;

  constructor(config: HyperspeedConfig) {
    this.api_key = config.api_key;
    this.organization = config.organization;
    this.links = new LinksV3(this.api_key, this.organization);
    this.redirects = new RedirectsV3(this.api_key, this.organization);
    this.collections = new CollectionsV3(this.api_key, this.organization);
    this.authors = new AuthorsV3(this.api_key, this.organization);
    this.content = new ContentV3(this.api_key, this.organization);
    this.comments = new CommentsV3(this.api_key, this.organization);
    this.categories = new CategoriesV3(this.api_key, this.organization);
  }
}
