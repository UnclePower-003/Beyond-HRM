import empMgmt from "./featureImg1.jpg";
import attendance from "./featureImg1.jpg";
import payroll from "./featureImg1.jpg";
import recruitment from "./featureImg1.jpg";
import reports from "./featureImg1.jpg";
import GeoLocation from "./GeoLocation.png";
import Memo from "./memo.png";

// nav
export const navItems = [
  { label: "Home", href: "/" },
  { label: "Contact us", href: "ContactUs" },
  { label: "About Us", href: "About" },
 
  { label: "Login", href: "Login" },
];

// keyfeatures
export const keyFeaturesItems = [
  {
    id: 1,
    title: "Core HRMS",
    desc: "Complete onboarding and manage employee data efficiently.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sapiente sequi, quia laudantium soluta laborum et illum excepturi! Nisi, dolores.",
    bg: "bg-[#fdecef]",
    img: empMgmt,
  },
  {
    id: 2,
    title: "Employee engagement",
    desc: "Motivate your workforce with tools for recognition and interaction.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sapiente sequi, quia laudantium soluta laborum et illum excepturi! Nisi, dolores.",
    bg: "bg-[#fef6ec]",
    img: attendance,
  },
  {
    id: 3,
    title: "People Analytics",
    desc: "Analyze performance metrics and employee growth easily.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sapiente sequi, quia laudantium soluta laborum et illum excepturi! Nisi, dolores.",
    bg: "bg-[#ffecec]",
    img: payroll,
  },
  {
    id: 4,
    title: "Leave and attendance",
    desc: "Track attendance, leave requests, and shift scheduling.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sapiente sequi, quia laudantium soluta laborum et illum excepturi! Nisi, dolores.",
    bg: "bg-[#fff2e1]",
    img: recruitment,
  },
  {
    id: 5,
    title: "Hiring and onboarding",
    desc: "Simplify your recruitment and onboarding workflows.Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae sapiente sequi, quia laudantium soluta laborum et illum excepturi! Nisi, dolores.",
    bg: "bg-[#fbe4e4]",
    img: reports,
  },
];

//why
export const stats = [
  { id: 1, value: "75", label: "Registered Businesses" },
  { id: 2, value: "400+", label: "Daily Users" },
  { id: 3, value: "50K", label: "Invoices Created" },
  { id: 4, value: "126+", label: "Online Resources" },
];

export const UniqueData = [
  {
    id: 1,
    title: "Geo Location and IP Based",
    description:
      "We develop advanced geo-location based software that empowers organizations with real-time location insights. Our solutions are secure, scalable, and efficient — helping enhance decision-making and operational excellence.",
    image: GeoLocation,
    reverse: false,
  },
  {
    id: 2,
    title: "Memo / Asset Management",
    description:
      "We deliver powerful memo and asset management software that simplifies tracking, documentation, and approvals. Our secure, scalable tools ensure efficiency, compliance, and transparency in daily operations.",
    image: Memo,
    reverse: true,
  },
];

//why us
export const whyChooseUsItems = [
  {
    id: 1,
    icon: Memo, // Path to your "Reduce HR workload" icon
    title: "Reduce HR Workload by 70%",
    description:
      "Automate routine tasks and free up your HR team for strategic initiatives.",
  },
  {
    id: 2,
    icon: Memo, // Path to your "Transparent payroll" icon
    title: "Transparent Payroll & Request Management",
    description:
      "Ensure accuracy and clarity in payroll, with easy employee request handling.",
  },
  {
    id: 3,
    icon: Memo, // Path to your "Real-time attendance" icon
    title: "Real-time Attendance & Leave Tracking",
    description:
      "Monitor employee presence and manage leave efficiently with instant updates.",
  },
  {
    id: 4,
    icon: Memo, // Path to your "Seamless communication" icon
    title: "Seamless Communication Between Teams",
    description:
      "Foster collaboration and ensure everyone stays connected and informed.",
  },
  {
    id: 5,
    icon: Memo, // Path to your "Cloud-based, secure" icon
    title: "Cloud-based, Secure & Mobile-Friendly",
    description:
      "Access your data anytime, anywhere, with top-tier security and convenience.",
  },
];
