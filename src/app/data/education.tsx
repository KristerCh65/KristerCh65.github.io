import { Text } from "@/app/i18n/language";

export type EducationItem = {
  id: number;
  title: Text;
  institution: Text;
  date: string;
};

export type CertificationItem = {
  id: number;
  // Official certificate names, shown as issued in both languages
  name: string;
  issuer: string;
  // Public verification page, when there is one
  link?: string;
};

export type LanguageItem = {
  name: Text;
  level: Text;
};

export const efSetLink = "https://cert.efset.org/9Yg6rh";
export const serviceNowLink = "https://nowlearning.servicenow.com/lxp?id=nl_public&user=kristermun686745";
export const credlyLink = "https://www.credly.com/users/krister-munguia/badges";

export const educationData: EducationItem[] = [
  {
    id: 1,
    title: { en: "B.S. Computer Engineering", es: "Ingeniería Informática" },
    institution: "CEUTEC",
    date: "2017 – 2022",
  },
  {
    id: 2,
    title: { en: "Cloud Computing", es: "Computación en la Nube" },
    institution: "Junior Achievement",
    date: "2024",
  },
];

export const certificationData: CertificationItem[] = [
  { id: 1, name: "EF SET English Certificate — C1 Advanced", issuer: "EF SET", link: efSetLink },
  { id: 11, name: "Certified Implementation Specialist – IT Service Management", issuer: "ServiceNow · 2023", link: serviceNowLink },
  { id: 12, name: "Certified Implementation Specialist – Customer Service Management", issuer: "ServiceNow · 2023", link: serviceNowLink },
  { id: 13, name: "ServiceNow Certified System Administrator", issuer: "ServiceNow · 2023", link: serviceNowLink },
  { id: 2, name: "Micro-Certification - Predictive Intelligence", issuer: "ServiceNow", link: serviceNowLink },
  { id: 3, name: "Micro-Certification - Configure the CMDB", issuer: "ServiceNow", link: serviceNowLink },
  { id: 4, name: "Machine Learning Pipelines with Azure ML Studio", issuer: "Coursera", link: "https://www.coursera.org/account/accomplishments/verify/C6TF87UUJ4VB" },
  { id: 5, name: "Foundations of User Experience (UX) Design", issuer: "Google", link: "https://www.coursera.org/account/accomplishments/verify/2QTDMDBNR5LL" },
  { id: 14, name: "Introduction to Front-End Development", issuer: "Meta", link: "https://www.coursera.org/account/accomplishments/verify/Y6H7AVJWWKKY" },
  { id: 6, name: "Seguridad Informática: Defensa contra las artes oscuras digitales", issuer: "Google", link: "https://www.coursera.org/account/accomplishments/verify/6NV5M6BMPREB" },
  { id: 7, name: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", link: "https://www.credly.com/badges/67aa7939-a794-4362-8be2-5492162fb8b6" },
  { id: 8, name: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy", link: "https://www.credly.com/badges/2a3796dd-a958-4c00-a0c3-ba8fc7f9a6ae" },
  { id: 9, name: "Scrum Master Professional Certificate (SMPC)", issuer: "CertiProf · 2021", link: "https://1drv.ms/b/s!AiSykK7NYfAFkesi638DM0LzLs1xJA" },
  { id: 10, name: "Scrum Foundation Professional Certificate (SFPC)", issuer: "CertiProf · 2020", link: "https://1drv.ms/b/s!AiSykK7NYfAF9yODwsJb0-TPEfvE" },
];

export const languageData: LanguageItem[] = [
  { name: { en: "Spanish", es: "Español" }, level: { en: "Native", es: "Nativo" } },
  { name: { en: "English", es: "Inglés" }, level: "C1 – EF SET" },
];
