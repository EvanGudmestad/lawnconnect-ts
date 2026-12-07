import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { auth, setOwnRole } from "../src/auth.js";
import { isKnownRole, roleForNewUser } from "../src/accountTypes.js";

// Like the other route tests: never reach for a real database.
vi.mock("../src/domain/providers.js", () => ({
  findProviders: vi.fn(),
  findProviderById: vi.fn(),
  insertProvider: vi.fn(),
  updateProviderById: vi.fn(),
  deleteProviderById: vi.fn(),
}));

describe("roleForNewUser (the sign-up hook's rule)", () => {
  it("gives a business sign-up the customer role", () => {
    expect(roleForNewUser("/sign-up/email", { accountType: "customer" })).toBe(
      "customer",
    );
  });

  it("gives a provider sign-up the provider role", () => {
    expect(roleForNewUser("/sign-up/email", { accountType: "provider" })).toBe(
      "provider",
    );
  });

  it("never hands out admin, even when asked", () => {
    expect(
      roleForNewUser("/sign-up/email", { accountType: "admin" }),
    ).toBeUndefined();
  });

  it("ignores made-up or missing account types", () => {
    expect(roleForNewUser("/sign-up/email", { accountType: "wizard" })).toBe(
      undefined,
    );
    expect(roleForNewUser("/sign-up/email", {})).toBeUndefined();
    expect(roleForNewUser("/sign-up/email", undefined)).toBeUndefined();
  });

  it("only listens to the email sign-up form", () => {
    expect(
      roleForNewUser("/admin/create-user", { accountType: "provider" }),
    ).toBeUndefined();
    expect(roleForNewUser(undefined, { accountType: "provider" })).toBe(
      undefined,
    );
  });
});

describe("isKnownRole", () => {
  it("knows our three roles and nothing else", () => {
    expect(isKnownRole("customer")).toBe(true);
    expect(isKnownRole("admin")).toBe(true);
    expect(isKnownRole("user")).toBe(false);
    expect(isKnownRole("toString")).toBe(false);
    expect(isKnownRole(undefined)).toBe(false);
  });
});

describe("POST /users/me/role (the 'Which are you?' step)", () => {
  const sam = { id: "64f0c0ffee0c0ffee0c0ff09", name: "Sam Google" };

  beforeEach(() => {
    vi.mocked(setOwnRole).mockClear();
    // A Google sign-up starts with the plugin's default role, "user".
    vi.mocked(auth.api.getSession).mockResolvedValue({
      user: { ...sam, role: "user" },
    } as never);
  });

  it("lets a person with no role pick provider", async () => {
    const res = await request(app)
      .post("/users/me/role")
      .send({ role: "provider" });
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ role: "provider" });
    expect(setOwnRole).toHaveBeenCalledWith(sam.id, "provider");
  });

  it("lets a person with no role pick customer", async () => {
    const res = await request(app)
      .post("/users/me/role")
      .send({ role: "customer" });
    expect(res.status).toBe(200);
    expect(setOwnRole).toHaveBeenCalledWith(sam.id, "customer");
  });

  it("refuses admin with 400 and writes nothing", async () => {
    const res = await request(app)
      .post("/users/me/role")
      .send({ role: "admin" });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("ValidationFailed");
    expect(setOwnRole).not.toHaveBeenCalled();
  });

  it("refuses with 409 once the person already has a role", async () => {
    vi.mocked(auth.api.getSession).mockResolvedValue({
      user: { ...sam, role: "customer" },
    } as never);
    const res = await request(app)
      .post("/users/me/role")
      .send({ role: "provider" });
    expect(res.status).toBe(409);
    expect(res.body).toEqual({ error: "You already have a role" });
    expect(setOwnRole).not.toHaveBeenCalled();
  });

  it("answers 401 when nobody is signed in", async () => {
    vi.mocked(auth.api.getSession).mockResolvedValue(null as never);
    const res = await request(app)
      .post("/users/me/role")
      .send({ role: "provider" });
    expect(res.status).toBe(401);
    expect(setOwnRole).not.toHaveBeenCalled();
  });
});
