import React from "react";
import { Link } from "react-router-dom";
import Variable from './AllExportedVariable';
import {
    PROFILE,
    SOCIAL_LINKS,
    CORE_STACK,
    PROJECTS,
    WORK_EXPERIENCE,
    EDUCATION,
    CERTIFICATIONS,
} from "../data/siteData";
import { GoMarkGithub } from "react-icons/go";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaLinkedin, FaFileCode, FaPlay, FaRegCalendarAlt, FaArrowRight, FaRegCopy, FaCheck } from "react-icons/fa";
import { SiCodesandbox } from "react-icons/si";
import moment from "moment";

export function Promotion() {
    console.log('%c Jika anda memiliki info lowongan kerja, tolong rekrut saya ya. lagi butuh kerjaan hehe. :(( ', 'background: #000; color: #bada55; display:block; padding:5px; font-size:16px;' );
}

export function BrandIcons() {
    return <>
        <div className={Variable.BrandIconsStyle.divStyle}>
            <a className={Variable.BrandIconsStyle.aStyle} href={SOCIAL_LINKS.facebook.url}><span className={Variable.BrandIconsStyle.spanStyle}><FaFacebookF/></span></a>
            <a className={Variable.BrandIconsStyle.aStyle} href={SOCIAL_LINKS.instagram.url}><span className={Variable.BrandIconsStyle.spanStyle}><FaInstagram/></span></a>
            <a className={Variable.BrandIconsStyle.aStyle} href={SOCIAL_LINKS.github.url}><span className={Variable.BrandIconsStyle.spanStyle}><GoMarkGithub/></span></a>
            <a className={Variable.BrandIconsStyle.aStyle} href={SOCIAL_LINKS.telegram.url}><span className={Variable.BrandIconsStyle.spanStyle}><FaTelegramPlane/></span></a>
            <a className={Variable.BrandIconsStyle.aStyle} href={SOCIAL_LINKS.linkedin.url}><span className={Variable.BrandIconsStyle.spanStyle}><FaLinkedin/></span></a>
        </div>
    </>
}

export function Contact() {
    const [copied, setCopied] = React.useState(false);

    const handleCopyEmail = () => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(PROFILE.emails.primary);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return <>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-slate-800 dark:text-slate-300 text-sm font-bold w-full max-w-2xl">
            <div className="flex flex-col items-start sm:items-center">
                <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold mb-1">Email</span>
                <div className="flex items-center gap-2">
                    <a href={`mailto:${PROFILE.emails.primary}`} className="hover:text-orange-500 transition-colors duration-200">
                        <span translate="no" className="text-sm md:text-base font-bold">{PROFILE.emails.primary}</span>
                    </a>
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        title="Salin email"
                        aria-label="Salin alamat email"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-slate-200 dark:bg-gray-700 text-slate-700 dark:text-gray-200 hover:bg-orange-500 hover:text-white transition-colors duration-200"
                    >
                        {copied ? <FaCheck className="text-emerald-400" /> : <FaRegCopy />}
                        <span>{copied ? "Tersalin!" : "Salin"}</span>
                    </button>
                </div>
            </div>
            <div className="flex flex-col items-start sm:items-center">
                <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 font-semibold mb-1">Lokasi</span>
                <span className="text-sm md:text-base font-bold">{PROFILE.location}</span>
            </div>
        </div>
    </>
}

export function Divider() {
    return <div className="border-b-4 border-slate-800 dark:border-white w-44 my-4"></div>
}

export function Title(props) {
    return <>
        <div className="w-full flex flex-row justify-center items-center">
            <span className="text-3xl md:text-4xl font-bold text-orange-500 mr-1">{props.title}</span>
            <span className="text-3xl md:text-4xl font-bold ml-1 text-slate-900 dark:text-white">{props.subtitle}</span>
        </div>
    </>
}

export function LabelWebDev() {
    return <>
        <div className="flex flex-row justify-center md:justify-start md:mt-4">
            <div className="date-wrapper flex flex-row mr-3">
                <span className="text-6xl md:text-7xl text-orange-500">24</span>
                <div className="flex flex-row">
                    <span className="text-8xl text-orange-500 ml-1">/</span>
                    <div className="inline-block align-baseline mt-10">
                        <span className="text-6xl md:text-7xl text-orange-500 ml-1">7</span>
                    </div>
                </div>
            </div>
            <div className="dev-wrapper flex flex-col ml-3 mt-5">
                <span className="text-2xl sm:text-3xl md:text-3xl lg:text-3xl xl:text-3xl text-slate-700 dark:text-gray-300">WEB DEV</span>
                <span translate="no" className="text-xl sm:text-2xl md:text-2xl lg:text-2xl xl:text-2xl text-slate-700 dark:text-gray-300">WANNA BE</span>
            </div>
        </div>
    </>
}

export function Images(props) {
    return <>
        <div className="flex items-center justify-center mt-12 mb-6">
            <img className="object-contain rounded-full h-60 w-60 md:h-80 md:w-80 border-solid border-2 border-slate-300 dark:border-white shadow-md" src={props.data} alt=""/>
        </div>
    </>
}

export function Card(props) {
    const projects = Variable.Projects;
    const q = (props.query || "").toLowerCase().trim();
    const activeFilter = (props.filter || "Semua").toLowerCase();

    const filteredArray = projects.filter((obj) => {
        const haystack = `${obj.title} ${obj.description} ${obj.env} ${obj.framework}`.toLowerCase();
        const matchesQuery = !q || haystack.indexOf(q) > -1;
        const matchesFilter = activeFilter === "semua" || haystack.indexOf(activeFilter) > -1;
        return matchesQuery && matchesFilter;
    });

    if (filteredArray.length === 0) {
        return <div className="col-span-full text-center py-10 text-sm text-slate-500 dark:text-gray-400">Tidak ada proyek yang cocok dengan pencarian Anda.</div>;
    }

    return <>
        {filteredArray.map(function(data, index) {
            return <div className="card transition ease-in-out hover:-translate-y-1 hover:scale-100 duration-300 w-[19rem] sm:w-[26rem] md:w-[19rem] xl:w-[22rem] 2xl:w-[26rem] bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 shadow-md rounded-lg mx-2 my-2" key={index}>
                <div className="flex flex-col p-4">
                    <div className="flex flex-col mb-6 pb-6 border-b border-slate-200 dark:border-gray-700">
                        <h1 className="truncate text-2xl font-bold text-slate-900 dark:text-white"><strong>{data.title}</strong></h1>
                        <div className="flex flex-row justify-between items-center py-2 rounded-md space-x-4 text-xs font-light text-slate-600 dark:text-slate-300">
                            <div className="flex flex-row">
                                <span className="mx-1"><FaFileCode/></span>
                                <span className="mx-1">{data.env}</span>
                            </div>
                            <div className="flex flex-row">
                                <span className="mx-1"><FaRegCalendarAlt/></span>
                                <span className="mx-1">{moment(data.created_at).format("MMM YYYY")}</span>
                            </div>
                        </div>
                        <p className="truncate flex items-center text-xs text-slate-600 dark:text-slate-300 mt-2 w-[17rem] sm:w-[24rem] md:w-[17rem] xl:w-[20rem] 2xl:w-[24rem] h-6 text-justify">{data.description}</p>
                        <div className="flex flex-row justify-end">
                            <span className="flex items-center text-xs text-slate-600 dark:text-slate-300 mt-2 h-6 mr-2"><SiCodesandbox /> </span>
                            <p className="flex items-center text-xs text-slate-600 dark:text-slate-300 mt-2 h-6 text-justify">{data.framework}</p>
                        </div>
                    </div>
                    <div className="flex flex-row justify-between items-center space-x-4 text-xs font-medium">
                        <div className="flex flex-row items-center">
                            {data.repoUrl ? (
                                <a className="mx-1" href={data.repoUrl}>
                                    <button className="flex flex-row items-center justify-center py-2 px-4 rounded-md bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white" type="button">
                                        <span className="mx-1">Lihat</span>
                                        <span className="mx-1"><GoMarkGithub/></span>
                                    </button>
                                </a>
                            ) : null}
                            {data.demoUrl ? (
                                <a className="mx-1" href={data.demoUrl}>
                                    <button className="flex flex-row items-center justify-center py-2 px-4 rounded-md bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white" type="button">
                                        <span className="mx-1">Demo</span>
                                        <span className="mx-1"><FaPlay/></span>
                                    </button>
                                </a>
                            ) : null}
                            {!data.repoUrl && !data.demoUrl ? (
                                <span className="text-xs italic text-slate-500 dark:text-slate-400">Internal / Private Project</span>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        })}
    </>
}

export function Personal(props) {
    return <>
        <div className="w-full my-4">
            <div className="hidden md:flex flex-row w-full greeter mt-6">
                <span className="text-sm text-slate-600 dark:text-gray-300">Halo, saya <span translate="no" className="text-sm font-bold text-slate-900 dark:text-white">{props.data.name}</span></span>
            </div>
            <LabelWebDev />
            <div className="w-full branding flex flex-col mt-6 md:mt-4">
                <span className="text-sm lg:text-base text-slate-600 dark:text-gray-300 text-center md:text-left">{props.data.bio}</span>
                <div className="w-full icons mt-6 flex md:justify-start justify-center">
                    <div className="w-full md:w-auto">
                        <BrandIcons />
                    </div>
                </div>
                <div className="flex flex-row justify-center md:justify-start gap-3 mt-6">
                    <Link to="/cv" className="px-5 py-2 rounded-md bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold transition-colors duration-200">
                        Lihat CV
                    </Link>
                    <Link to="/projects" className="px-5 py-2 rounded-md border border-slate-300 dark:border-gray-600 hover:bg-slate-100 dark:hover:bg-gray-700 text-slate-800 dark:text-gray-200 text-sm font-semibold transition-colors duration-200">
                        Lihat Proyek
                    </Link>
                </div>
            </div>
        </div>
    </>
}

const FEATURED_WORK = PROJECTS.filter((p) => p.featured).map((p) => p.featured);

export function Content(props){
    const currentJob = WORK_EXPERIENCE[WORK_EXPERIENCE.length - 1];
    const pondokCert = CERTIFICATIONS[CERTIFICATIONS.length - 1];
    const latestEdu = EDUCATION[EDUCATION.length - 1];

    return <>
        <div className="w-full max-w-5xl mx-auto">
            <div className="md:hidden w-full flex flex-row justify-start greeter mt-10">
                <span className="text-sm text-slate-700 dark:text-gray-300">Halo, saya <span translate="no" className="text-sm font-bold text-slate-900 dark:text-white">{props.data.name || PROFILE.shortName}</span></span>
            </div>

            {/* Hero */}
            <div className="md:w-full md:flex flex-row justify-center items-center md:gap-12 lg:gap-16 md:my-12">
                <div className="images shrink-0">
                    <Images data={props.data.avatar_url} />
                </div>
                <div className="personal mt-8 md:mt-0 flex-1">
                    <Personal data={props.data} />
                </div>
            </div>

            {/* Ringkasan & Pengalaman (fills desktop cleanly, clean stack on mobile) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 pt-10 border-t border-slate-200 dark:border-gray-700">
                <div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                        Tentang <span className="text-orange-500">Saya</span>
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-300">
                        {PROFILE.shortSummary}
                    </p>
                    <div className="relative overflow-hidden mt-4 py-1">
                        <div className="animate-marquee gap-2">
                            {[...CORE_STACK, ...CORE_STACK].map((tech, idx) => (
                                <span
                                    key={`${tech}-${idx}`}
                                    className="px-2.5 py-1 text-xs font-medium rounded bg-slate-200/80 dark:bg-gray-900 text-slate-700 dark:text-gray-300 border border-slate-300/60 dark:border-gray-700 shrink-0"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                            Pengalaman &amp; <span className="text-orange-500">Pendidikan</span>
                        </h2>
                        <Link to="/cv" className="text-xs font-semibold text-orange-500 hover:underline flex items-center gap-1">
                            <span>Detail CV</span>
                            <FaArrowRight className="text-[10px]" />
                        </Link>
                    </div>
                    <div className="space-y-3 text-sm">
                        <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700">
                            <div className="flex justify-between items-baseline">
                                <span className="font-bold text-slate-900 dark:text-white">{currentJob.role}</span>
                                <span className="text-xs text-slate-500 dark:text-gray-400">{currentJob.shortPeriod}</span>
                            </div>
                            <div className="text-xs text-slate-600 dark:text-gray-300 mt-0.5">{currentJob.company} • {currentJob.type}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700">
                            <div className="flex justify-between items-baseline">
                                <span className="font-bold text-slate-900 dark:text-white">{pondokCert.title}</span>
                                <span className="text-xs text-slate-500 dark:text-gray-400">{pondokCert.period}</span>
                            </div>
                            <div className="text-xs text-slate-600 dark:text-gray-300 mt-0.5">{pondokCert.issuer}</div>
                        </div>
                        <div className="p-3 rounded-lg bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700">
                            <div className="flex justify-between items-baseline">
                                <span className="font-bold text-slate-900 dark:text-white">{latestEdu.major}</span>
                                <span className="text-xs text-slate-500 dark:text-gray-400">{latestEdu.period}</span>
                            </div>
                            <div className="text-xs text-slate-600 dark:text-gray-300 mt-0.5">{latestEdu.school}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Proyek Pilihan */}
            <div className="mt-12 pt-10 border-t border-slate-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                        Proyek <span className="text-orange-500">Pilihan</span>
                    </h2>
                    <Link to="/projects" className="text-xs font-semibold text-orange-500 hover:underline flex items-center gap-1">
                        <span>Semua Proyek</span>
                        <FaArrowRight className="text-[10px]" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {FEATURED_WORK.map((item) => (
                        <div
                            key={item.title}
                            className="p-5 rounded-lg bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 shadow-sm hover:border-orange-500/60 transition-colors duration-200"
                        >
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <h3 className="font-bold text-base text-slate-900 dark:text-white">{item.title}</h3>
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 shrink-0">
                                    {item.tag}
                                </span>
                            </div>
                            <p className="text-xs leading-relaxed text-slate-600 dark:text-gray-300">{item.description}</p>
                            <div className="text-[11px] font-medium text-slate-500 dark:text-gray-400 mt-3">{item.stack}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Kontak Saya */}
            <div className="minat mt-14 pt-10 border-t border-slate-200 dark:border-gray-700 flex flex-col justify-center">
                <div className="flex flex-col justify-center items-center w-full">
                    <Title title="Kontak" subtitle="saya" />
                    <Divider />
                </div>
                <div className="flex justify-center items-center mt-8">
                    <Contact />
                </div>
            </div>
        </div>
    </>
}

export function Footer() {
    return <>
        <div className="w-full flex flex-row justify-between items-center text-slate-600 dark:text-gray-300">
            <div className="flex flex-row ml-12 lg:ml-32 xl:ml-52 2xl:ml-80">
                <span className="cursor-pointer mr-2"> Dibuat menggunakan ReactJs, hak cipta &copy; {new Date().getFullYear()} </span>
                <span className="cursor-pointer hover:pl-3 hover:pr-1 pl-1 pr-3 hover:duration-200 hover:border-b hover:border-slate-600 dark:hover:border-white"> <a translate="no" href={SOCIAL_LINKS.github.url}>{PROFILE.githubUsername}</a></span>
            </div>
            <div className="flex flex-row mr-12 lg:mr-32 xl:mr-52 2xl:mr-80">
                <a className="p-0 hover:p-2" href={SOCIAL_LINKS.facebook.url}><span className="flex justify-center items-center mx-2 rounded-full bg-slate-800 text-white dark:bg-white dark:text-black w-8 h-8 text-lg"><FaFacebookF/></span></a>
                <a className="p-0 hover:p-2" href={SOCIAL_LINKS.instagram.url}><span className="flex justify-center items-center mx-2 rounded-full bg-slate-800 text-white dark:bg-white dark:text-black w-8 h-8 text-lg"><FaInstagram/></span></a>
                <a className="p-0 hover:p-2" href={SOCIAL_LINKS.github.url}><span className="flex justify-center items-center mx-2 rounded-full bg-slate-800 text-white dark:bg-white dark:text-black w-8 h-8 text-lg"><GoMarkGithub/></span></a>
            </div>
        </div>
    </>
}