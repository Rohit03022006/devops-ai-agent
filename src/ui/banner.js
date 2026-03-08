import figlet from "figlet";
import gradient from "gradient-string";

export const banners = {
    welcome: () => {
        const text = figlet.textSync("DevOps AI", {
            font: "ANSI Shadow",
            horizontalLayout: "default",
            verticalLayout: "default"
        });
        const colorfulBanner = gradient(["#00ffff", "#0088ff", "#ff00ff"])(text);
        return colorfulBanner;
    }
};
