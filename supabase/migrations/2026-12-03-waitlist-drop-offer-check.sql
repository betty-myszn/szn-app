-- The offer check rejected every waitlist added after it was last updated (money-workshop,
-- sag-workshop, baddie-coven-nyc, rich-btch-rising-programme): Solstral got the contact, the insert
-- failed and she saw "Something glitched" with no confirmation email. /api/waitlist already validates
-- the offer against OFFERS (isOfferSlug), so the database check only duplicates it and breaks each launch.
alter table waitlist_signups drop constraint if exists waitlist_signups_offer_check;
