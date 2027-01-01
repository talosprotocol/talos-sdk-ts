/**
 * Talos SDK Version Exports
 *
 * Required by VERSIONING.md for SDK compliance.
 */

import metadata from "../package.json" with { type: "json" };

export const SDK_VERSION = metadata.version;
export const SUPPORTED_PROTOCOL_RANGE: [string, string] = ["1.0", "1.x"];
export const CONTRACT_MANIFEST_HASH = "3gi_Ti6G17oMQabjDlVUXcfBqOjN4HswNdD4Lu0uyyI";
