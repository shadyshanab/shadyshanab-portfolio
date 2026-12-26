'use client';
import Link from "next/link";
import HeroEmailIcon from "@/svg/home/HeroIcons/HeroEmailIcon";
import Linkedin from "@/svg/icons/Linkedin";
import Github from "@/svg/icons/Github";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/I18nProvider";

// hero 01 social links
interface HeroDataType {
  id: number;
  name: 'linkedin' | 'email' | 'github';
  link: string;
  icon: React.JSX.Element;
}

const hero_social_data: HeroDataType[] = [
  {
    id: 1,
    name: 'linkedin',
    link: site.linkedin,
    icon: <Linkedin />,
  },
  {
    id: 2,
    name: 'email',
    link: `mailto:${site.email}`,
    icon: <HeroEmailIcon />,
  },
  {
    id: 3,
    name: 'github',
    link: site.github,
    icon: <Github />,
  }
]

export const HeroSocialLinks = () => {
  const { t: { social } } = useI18n();
  return (
    <>
      {hero_social_data.map((h_item, h_index) => (
        <Link
          key={h_index}
          href={h_item.link}
          aria-label={social[h_item.name]}
          rel="me noopener"
          target="_blank">
          {h_item.icon}
        </Link>
      ))}
    </>
  )
}



// hero social links home three
interface HDataType {
  id: number;
  link: string;
  title: string;
}
const hero_link_home_three: HDataType[] = [
  {
    id: 1,
    link: "https://www.facebook.com",
    title: "Facebook",
  },
  {
    id: 2,
    link: "https://www.twitter.com",
    title: "Twitter",
  },
  {
    id: 3,
    link: "https://www.dribble.com",
    title: "Dribble",
  },
  {
    id: 4,
    link: "https://www.instagram.com",
    title: "Instagram",
  }
]
export const HeroSocialLinksHomeThree = () => {
  return (
    <>
      {hero_link_home_three.map((h_item, h_index) => (
        <Link
          key={h_index}
          href={h_item.link}
          target="_blank">
          {h_item.title}
        </Link>
      ))}
    </>
  )

}


// copy right text
type copy_right_text_type = {
  copy_right?: React.JSX.Element;
  copy_rigth_2?: string;
}

const copy_right_text: copy_right_text_type = {
  copy_right: <>
    © {new Date().getFullYear()}  Diego, All Rights Reserved • <span>Credits</span>
  </>,
  copy_rigth_2: `Themepure © ${new Date().getFullYear()}. All rights reserved.`
}

const { copy_right, copy_rigth_2 } = copy_right_text
export const CopyRight = ({style_2}: any) => {
  return (
    <> { style_2 ? copy_rigth_2 : copy_right}</>
  )
}


