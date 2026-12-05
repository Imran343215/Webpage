import getMongoClient from "@/lib/mongodb";
import { DEFAULT_THEME, isTheme } from "@/lib/themes";

export async function getSharedTheme() {
  const client = await getMongoClient();
  const settings = client.db("webscape").collection("site_settings");
  const saved = await settings.findOne({ _id: "site-theme" });
  return isTheme(saved?.theme) ? saved.theme : DEFAULT_THEME;
}
