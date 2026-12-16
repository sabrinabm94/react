const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const { applicationDefault, initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");

async function main() {
    const uid = process.argv[2];
    if (!uid) {
        throw new Error("Usage: npm run admin:grant -- <firebase-auth-uid>");
    }

    const envPath = resolve(process.cwd(), ".env.local");
    const envFile = readFileSync(envPath, "utf8");
    const projectIdLine = envFile
        .split(/\r?\n/)
        .find((line) => /^\s*VITE_FIREBASE_PROJECT_ID\s*=/.test(line));
    const projectId = projectIdLine
        ? projectIdLine.split("=").slice(1).join("=").trim().replace(/^["']|["']$/g, "")
        : "";

    if (!projectId) {
        throw new Error(`VITE_FIREBASE_PROJECT_ID is missing from ${envPath}`);
    }

    initializeApp({
        credential: applicationDefault(),
        projectId,
    });

    const auth = getAuth();
    const user = await auth.getUser(uid);
    await auth.setCustomUserClaims(uid, {
        ...(user.customClaims || {}),
        admin: true,
    });

    console.log(`Admin claim granted to ${user.email || uid} in ${projectId}.`);
}

main().catch((error) => {
    console.error("Could not grant admin claim:", error.message);
    process.exitCode = 1;
});
