-- Advisor categories for Advisory Board members (set in the /admin CMS).
--
-- Each member may hold one or more categories, which scope what AltVivo asks
-- of them (see the "Advisor terms of engagement" letter template). The list is
-- kept in step with ADVISOR_CATEGORIES in altvivo-core/src/routes/admin.ts.

ALTER TABLE advisory_board_members ADD COLUMN categories text[] NOT NULL DEFAULT '{}';

ALTER TABLE advisory_board_members
  ADD CONSTRAINT advisory_categories_chk CHECK (
    cardinality(categories) <= 7
    AND categories <@ ARRAY['SCIENTIFIC','ACADEMIC','FINANCIAL','REGULATORY','LEGAL_IP','TECHNOLOGY','GROWTH']::text[]
  );
