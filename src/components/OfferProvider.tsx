"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultOffer,
  getOfferUrl,
  normalizeOffer,
  type OfferConfig,
  type OfferInput,
} from "@/data/offer";

type OfferContextValue = {
  offer: OfferConfig;
  /** True after the first remote attempt finishes (success or fail). */
  ready: boolean;
  source: "default" | "remote";
};

const OfferContext = createContext<OfferContextValue>({
  offer: defaultOffer,
  ready: !getOfferUrl(),
  source: "default",
});

export function OfferProvider({ children }: { children: ReactNode }) {
  const remoteUrl = useMemo(() => getOfferUrl(), []);
  const [offer, setOffer] = useState<OfferConfig>(defaultOffer);
  const [ready, setReady] = useState(!remoteUrl);
  const [source, setSource] = useState<"default" | "remote">("default");

  useEffect(() => {
    if (!remoteUrl) return;

    let cancelled = false;
    const ctrl = new AbortController();

    (async () => {
      try {
        const res = await fetch(remoteUrl, {
          signal: ctrl.signal,
          cache: "no-store",
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error(`offer ${res.status}`);
        const data = (await res.json()) as OfferInput;
        if (cancelled) return;
        setOffer(normalizeOffer(data));
        setSource("remote");
      } catch {
        if (!cancelled) {
          setOffer(defaultOffer);
          setSource("default");
        }
      } finally {
        if (!cancelled) setReady(true);
      }
    })();

    return () => {
      cancelled = true;
      ctrl.abort();
    };
  }, [remoteUrl]);

  const value = useMemo(
    () => ({ offer, ready, source }),
    [offer, ready, source],
  );

  return (
    <OfferContext.Provider value={value}>{children}</OfferContext.Provider>
  );
}

export function useOffer(): OfferContextValue {
  return useContext(OfferContext);
}
