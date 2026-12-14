import { PROJECTS } from "../data/siteData";

const BrandIconsStyle = {
    divStyle: "w-full flex flex-row justify-center items-center",
    aStyle: "transition ease-in-out hover:-translate-y-1 hover:scale-110 duration-300",
    spanStyle: "flex justify-center items-center mx-2 rounded-full bg-slate-800 text-white dark:bg-white dark:text-black w-8 h-8 text-lg shadow-sm"
};

const exportedStyle = { BrandIconsStyle, Projects: PROJECTS };

export default exportedStyle;
