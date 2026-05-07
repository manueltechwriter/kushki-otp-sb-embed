import axios from "axios";

const MID = "42e4961b929b43129984b194d00c43ab";
const noop: any = {
  requestToken: (_o: any, cb: any) => cb({ error: true, message: "Kushki unavailable" }),
  requestSecureServiceValidation: (_o: any, cb: any) => cb({ error: true, message: "Kushki unavailable" }),
};
let _inst: any = noop;

(async () => {
  try {
    const mod: any = await import("@kushki/js");
    const K = mod.Kushki || (mod.default && mod.default.Kushki) || mod.default;
    _inst = new K({ merchantId: MID, inTestEnvironment: true });
    console.log("[Kushki] ready");
  } catch (e) {
    console.warn("[Kushki] init failed:", e);
  }
})();

export const kushki: any = new Proxy({} as any, {
  get(_, p: string) {
    return typeof _inst[p] === "function" ? _inst[p].bind(_inst) : _inst[p];
  },
});

export const exampleAPI = axios.create({
  baseURL: "https://kushki-backend-examples.vercel.app/api",
});
