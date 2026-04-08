import NextAuth from "next-auth";
import authConfig from "./auth.config"; // Importa a config leve
import fs from "fs";
import path from "path";

const dbPath = path.resolve(process.cwd(), "src/data/users.json");

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false;
      const users = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
      const userExists = users.find((u: any) => u.email === user.email);

      if (!userExists) {
        users.push({
          id: crypto.randomUUID(),
          name: user.name,
          email: user.email,
          image: user.image,
        });
        fs.writeFileSync(dbPath, JSON.stringify(users, null, 2));
      }
      return true;
    },
    async session({ session }) {
      const users = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
      const dbUser = users.find((u: any) => u.email === session.user.email);
      if (dbUser && session.user) {
        session.user.id = dbUser.id;
      }
      return session;
    },
  },
});