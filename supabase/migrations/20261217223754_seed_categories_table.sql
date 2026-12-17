DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM categories) THEN
    INSERT INTO categories (text) VALUES ('Salary');
    INSERT INTO categories (text) VALUES ('Freelance');
    INSERT INTO categories (text) VALUES ('Housing');
    INSERT INTO categories (text) VALUES ('Groceries');
    INSERT INTO categories (text) VALUES ('Dining');
    INSERT INTO categories (text) VALUES ('Transport');
    INSERT INTO categories (text) VALUES ('Entertainment');
    INSERT INTO categories (text) VALUES ('Utilities');
  END IF;
END $$;
