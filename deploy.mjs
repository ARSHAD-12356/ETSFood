import SftpClient from "ssh2-sftp-client";
import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import readline from "readline";
import { stdin, stdout } from "process";

const config = {
    host: "72.61.238.118",
    port: 22,
    username: "etsfoods",
    remotePath: "/home/etsfoods/web/etsfoods.co.in/public_html",
};

function askPassword() {
    return new Promise((resolve) => {
        stdout.write("Hosting SFTP password: ");
        stdin.setRawMode(true);
        stdin.resume();

        let password = "";

        const onData = (chunk) => {
            // A paste arrives as one chunk (often with the Enter attached, and
            // wrapped in bracketed-paste markers), so handle it character by character.
            const text = chunk.toString().replace(/\x1b\[20[01]~/g, "");

            for (const char of text) {
                if (char === "\u0003") {
                    stdin.setRawMode(false);
                    process.exit();
                }

                if (char === "\r" || char === "\n") {
                    stdin.setRawMode(false);
                    stdin.pause();
                    stdin.removeListener("data", onData);
                    stdout.write("\n");
                    resolve(password);
                    return;
                } else if (char === "\u007f" || char === "\b") {
                    password = password.slice(0, -1);
                } else if (char >= " ") {
                    password += char;
                }
            }
        };

        stdin.on("data", onData);
    });
}

async function deploy() {
    const password = await askPassword();
    const sftp = new SftpClient();

    try {
        console.log("Building website...");
        execSync("npm run build", { stdio: "inherit" });

        if (!fs.existsSync("out/index.html")) {
            throw new Error("Build failed: out/index.html not found");
        }

        console.log("Connecting to hosting...");
        await sftp.connect({ ...config, password });

        console.log("Uploading website...");
        await sftp.uploadDir(path.resolve("out"), config.remotePath);

        console.log("Deployment completed!");
    } catch (error) {
        console.error("Deployment failed:", error.message);
        process.exitCode = 1;
    } finally {
        await sftp.end().catch(() => { });
    }
}

deploy();