import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { getFromStorage, renameStorageKey, saveToStorage } from "./storageUtils";

const isNumberList = (data: unknown): data is number[] =>
  Array.isArray(data) && data.every((item) => typeof item === "number");

const blockStorage = () => {
  const blocked = () => {
    throw new Error("storage blocked");
  };
  jest.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  jest.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
  jest.spyOn(Storage.prototype, "removeItem").mockImplementation(blocked);
};

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("saveToStorage", () => {
  it("stores the value as JSON", () => {
    saveToStorage("key", [1, 2]);
    expect(localStorage.getItem("key")).toBe("[1,2]");
  });

  it("does not throw when storage is blocked or full", () => {
    blockStorage();
    expect(() => saveToStorage("key", [1])).not.toThrow();
  });
});

describe("getFromStorage", () => {
  it("returns the stored value", () => {
    localStorage.setItem("key", "[1,2]");
    expect(getFromStorage("key", isNumberList)).toEqual([1, 2]);
  });

  it("returns null for a missing key", () => {
    expect(getFromStorage("key", isNumberList)).toBeNull();
  });

  it("returns null for a value that is not JSON", () => {
    localStorage.setItem("key", "{not json");
    expect(getFromStorage("key", isNumberList)).toBeNull();
  });

  it("returns null for a value of another shape", () => {
    localStorage.setItem("key", '{"a":1}');
    expect(getFromStorage("key", isNumberList)).toBeNull();
  });

  it("returns null when storage is blocked", () => {
    blockStorage();
    expect(getFromStorage("key", isNumberList)).toBeNull();
  });
});

describe("renameStorageKey", () => {
  it("moves the value to the new key", () => {
    localStorage.setItem("old", "[1]");
    renameStorageKey("old", "new");
    expect(localStorage.getItem("new")).toBe("[1]");
    expect(localStorage.getItem("old")).toBeNull();
  });

  it("keeps a value already under the new key and drops the old one", () => {
    localStorage.setItem("old", "[1]");
    localStorage.setItem("new", "[2]");
    renameStorageKey("old", "new");
    expect(localStorage.getItem("new")).toBe("[2]");
    expect(localStorage.getItem("old")).toBeNull();
  });

  it("does nothing when the old key is missing", () => {
    renameStorageKey("old", "new");
    expect(localStorage.length).toBe(0);
  });

  it("does not throw when storage is blocked", () => {
    blockStorage();
    expect(() => renameStorageKey("old", "new")).not.toThrow();
  });
});
