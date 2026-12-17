import { createClient } from "@/lib/supabase/client";
import { User } from '@supabase/supabase-js'
import { useEffect, useState } from "react";

export function useUser() {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {

    const getUser = async () => {
      setLoading(true);
      const user = await supabase.auth.getUser();
      setUser(user.data.user);
      setLoading(false);
    }

    getUser()
  }, []);

  return { user, loading };
}
