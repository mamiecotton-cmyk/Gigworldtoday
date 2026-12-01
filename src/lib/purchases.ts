import { createServerSupabase, createSupabaseRouteClient } from "@/lib/supabaseServer";

export const RENTAL_BLUEPRINT_SLUG = "rental-blueprint";
export const RENTAL_BLUEPRINT_FILE = "no-car-gig-blueprint.pdf";
export const MEMBERS_BUCKET = "members-files";

export type MemberAccess = {
  user: { id: string; email: string | null } | null;
  hasPurchase: boolean;
};

/**
 * Returns the signed-in user (if any) and whether they own the product.
 * Ownership is matched by user id, or by the email used at checkout.
 * Email matching is an exact match on the normalized (trimmed, lowercased)
 * address — never ILIKE, whose % and _ wildcards could match a different
 * person's purchase. The Stripe webhook stores emails normalized the
 * same way, so the exact match holds.
 */
export async function getMemberAccess(productSlug: string): Promise<MemberAccess> {
  const authClient = await createSupabaseRouteClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();

  if (!user) return { user: null, hasPurchase: false };

  const admin = createServerSupabase();
  const email = user.email?.trim().toLowerCase() ?? "";

  const { data: byUserId } = await admin
    .from("purchases")
    .select("id")
    .eq("product_slug", productSlug)
    .eq("user_id", user.id)
    .limit(1);

  let hasPurchase = !!byUserId && byUserId.length > 0;

  if (!hasPurchase && email) {
    const { data: byEmail } = await admin
      .from("purchases")
      .select("id")
      .eq("product_slug", productSlug)
      .eq("email", email)
      .limit(1);

    hasPurchase = !!byEmail && byEmail.length > 0;
  }

  return {
    user: { id: user.id, email: user.email ?? null },
    hasPurchase,
  };
}
