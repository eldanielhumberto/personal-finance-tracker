DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM global_categories) THEN
    INSERT INTO global_categories (text) VALUES ('Salary');
    INSERT INTO global_categories (text) VALUES ('Freelance');
    INSERT INTO global_categories (text) VALUES ('Housing');
    INSERT INTO global_categories (text) VALUES ('Groceries');
    INSERT INTO global_categories (text) VALUES ('Dining');
    INSERT INTO global_categories (text) VALUES ('Transport');
    INSERT INTO global_categories (text) VALUES ('Entertainment');
    INSERT INTO global_categories (text) VALUES ('Utilities');
  END IF;
END $$;
