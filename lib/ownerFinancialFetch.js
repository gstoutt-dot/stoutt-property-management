import { supabase } from "./supabaseClient";

export async function ownerFinancialFetch(url, options = {}) {
  if (!/^\/api\/(accounting\/owner-balance|owner\/account-ledger|ava\/get-owner-balance)(\?|$)/.test(url))
    throw new Error("Unexpected financial endpoint");
  const { data } = await supabase.auth.getSession();
  const headers = new Headers(options.headers || {});
  if (data?.session?.access_token) headers.set("Authorization", "Bearer " + data.session.access_token);
  return fetch(url, { ...options, headers, cache: "no-store", redirect: "error" });
}
