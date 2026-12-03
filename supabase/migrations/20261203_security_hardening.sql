-- Security hardening (2026-12-03)
-- 1) Bina login wale (anon) ko sirf wahi permission do jo zaroori hai.
--    RLS pehle se data bachata hai, yeh doosri deewar hai (defense in depth).
revoke all on all tables in schema public from anon;
grant insert on public.site_visits to anon;

-- TRUNCATE RLS ko bypass karta hai: kisi bhi app role ko iski zaroorat nahi.
revoke truncate on all tables in schema public from anon, authenticated;

-- Aage banne wali tables par anon ko apne aap koi permission na mile.
alter default privileges in schema public revoke all on tables from anon;

-- 2) Functions: anon sirf track_repairs chala sake (repair status page).
revoke execute on all functions in schema public from anon, public;
grant execute on function public.track_repairs(text) to anon;
grant execute on function
  public.track_repairs(text), public.is_admin(), public.is_member(), public.can_view_entries(),
  public.add_customer_or_get(text, text), public.adjust_stock(uuid, integer, text, uuid, text),
  public.create_sale_with_parts(jsonb, jsonb), public.get_visit_stats()
  to authenticated;
-- Trigger functions ko API se bulana zaroori nahi.
revoke execute on function public.handle_new_user(), public.log_repair_status(), public.log_stock_change(),
  public.repairs_protect(), public.return_sale_parts() from authenticated;

-- 3) Koi bhi naya auth account apne aap "staff" na ban jaaye.
--    Staff sirf Admin ke create-staff function se banta hai (woh profile khud upsert karta hai).
--    Agar kabhi signup galti se khul bhi gaya, anjaan user ko koi data nahi milega.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.raw_app_meta_data->>'staff_invite', '') = 'true' then
    insert into public.profiles (id, full_name, role, can_view)
    values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email), 'staff', false)
    on conflict (id) do nothing;
  end if;
  return new;
end; $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- 4) Visit counter (bina login ke likha jaata hai): lambi/kachra entries rok do.
alter table public.site_visits
  add constraint site_visits_len_chk check (
    char_length(coalesce(path, '')) <= 200 and char_length(coalesce(referrer, '')) <= 200
    and char_length(coalesce(device, '')) <= 16 and char_length(coalesce(lang, '')) <= 16
    and char_length(coalesce(sid, '')) <= 40
  );
