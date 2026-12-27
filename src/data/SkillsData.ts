import {StaticImageData} from "next/image";
import skill_img_1 from "@/assets/img/skill/angular.png";
import skill_img_2 from "@/assets/img/skill/wp.png";
import skill_img_3 from "@/assets/img/skill/react_native.png";
import skill_img_4 from "@/assets/img/skill/html.png";
import skill_img_5 from "@/assets/img/skill/reactjs.png";
import skill_img_6 from "@/assets/img/skill/nextjs.png";

// NEW SKILL ICONS — replace with your real files when you add them
import js_icon from "@/assets/img/skill/js_icon.png";
import ts_icon from "@/assets/img/skill/ts_icon.png";
import css_icon from "@/assets/img/skill/css_icon.png";
import python_icon from "@/assets/img/skill/python_icon.png";
import php_icon from "@/assets/img/skill/php_icon.png";
import redux_icon from "@/assets/img/skill/redux_icon.png";
import rquery_icon from "@/assets/img/skill/rquery_icon.png";
import tailwind_icon from "@/assets/img/skill/tailwind_icon.png";
import mui_icon from "@/assets/img/skill/mui_icon.png";
import antd_icon from "@/assets/img/skill/antd_icon.png";
import git_icon from "@/assets/img/skill/git_icon.png";
import mysql_icon from "@/assets/img/skill/mysql_icon.png";
import aws_icon from "@/assets/img/skill/aws_icon.png";
import stripe_icon from "@/assets/img/skill/stripe_icon.png";
import socket_icon from "@/assets/img/skill/socket_icon.png";
import devops_icon from "@/assets/img/skill/devops_icon.png";
import woo_icon from "@/assets/img/skill/woo_icon.png";
import shopify_icon from "@/assets/img/skill/shopify_icon.png";

import scss_icon from "@/assets/img/skill/scss_icon.png";
import bootstrap_icon from "@/assets/img/skill/bootstrap_icon.png";
import shadcn_icon from "@/assets/img/skill/shadcn_icon.png";
import styled_components_icon from "@/assets/img/skill/styled_components_icon.png";
import react_hook_form_icon from "@/assets/img/skill/react_hook_form_icon.png";
import zod_icon from "@/assets/img/skill/zod_icon.png";
import framer_motion_icon from "@/assets/img/skill/framer_motion_icon.png";
import gsap_icon from "@/assets/img/skill/gsap_icon.png";
import vite_icon from "@/assets/img/skill/vite_icon.png";
import postgresql_icon from "@/assets/img/skill/postgresql_icon.png";
import firebase_icon from "@/assets/img/skill/firebase_icon.png";
import docker_icon from "@/assets/img/skill/docker_icon.png";
import gitlab_icon from "@/assets/img/skill/gitlab_icon.png";
import vercel_icon from "@/assets/img/skill/vercel_icon.png";
import sentry_icon from "@/assets/img/skill/sentry_icon.png";
import jest_icon from "@/assets/img/skill/jest_icon.png";
import vitest_icon from "@/assets/img/skill/vitest_icon.png";

import figma_icon from "@/assets/img/skill/figma.png";


interface DataType {
    skill_data: {
        tab_id: string;
        items: {
            img: StaticImageData;
            title: string;
        }[];
    }[];
}

export const skill_content: DataType = {
    skill_data: [
        {
            tab_id: "development",
            items: [
                // --- Frameworks ---
                { img: skill_img_5, title: "ReactJS" },
                { img: skill_img_6, title: "NextJS" },
                { img: skill_img_3, title: "React Native" },
                { img: skill_img_1, title: "Angular" },

                // --- Languages ---
                { img: js_icon, title: "JavaScript" },
                { img: ts_icon, title: "TypeScript" },
                { img: skill_img_4, title: "HTML" },
                { img: css_icon, title: "CSS" },
                { img: scss_icon, title: "SCSS" },
                { img: python_icon, title: "Python" },
                { img: php_icon, title: "PHP" },

                // --- State Management ---
                { img: redux_icon, title: "Redux" },
                { img: rquery_icon, title: "React Query" },

                // --- UI Libraries ---
                { img: tailwind_icon, title: "Tailwind CSS" },
                { img: mui_icon, title: "Material UI" },
                { img: antd_icon, title: "Ant Design" },
                { img: shadcn_icon, title: "shadcn/ui" },
                { img: bootstrap_icon, title: "Bootstrap" },
                { img: styled_components_icon, title: "Styled Components" },

                // --- Forms, Animation, Build ---
                { img: react_hook_form_icon, title: "React Hook Form" },
                { img: zod_icon, title: "Zod" },
                { img: framer_motion_icon, title: "Framer Motion" },
                { img: gsap_icon, title: "GSAP" },
                { img: vite_icon, title: "Vite" },
            ],
        },

        {
            tab_id: "tools",
            items: [
                // --- CMS / Ecommerce ---
                { img: skill_img_2, title: "WordPress" },
                { img: woo_icon, title: "WooCommerce" },
                { img: shopify_icon, title: "Shopify" },

                // --- Tools / Services / Infrastructure ---
                { img: git_icon, title: "Git" },
                { img: gitlab_icon, title: "GitLab" },
                { img: docker_icon, title: "Docker" },
                { img: vercel_icon, title: "Vercel" },
                { img: aws_icon, title: "AWS" },
                { img: stripe_icon, title: "Stripe" },
                { img: socket_icon, title: "Socket.IO" },
                { img: devops_icon, title: "DevOps" },
                { img: mysql_icon, title: "MySQL" },
                { img: postgresql_icon, title: "PostgreSQL" },
                { img: firebase_icon, title: "Firebase" },
                { img: sentry_icon, title: "Sentry" },
                { img: jest_icon, title: "Jest" },
                { img: vitest_icon, title: "Vitest" },
                { img: figma_icon, title: "Figma" },
            ],
        }
    ]
};
