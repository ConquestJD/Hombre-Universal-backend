/**
 * Railway, Docker y otros entornos inyectan variables en process.env.
 * ConfigService a veces no las expone hasta que exista .env; priorizamos process.env.
 */
export function envRequired(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing "${name}". Set it in Railway → your **Web** service → Variables (exact name, case-sensitive), then redeploy.`,
    );
  }
  return value;
}
