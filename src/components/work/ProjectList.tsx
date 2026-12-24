import { DesktopWork, MobileWork } from "@/components/shared/ProjectLists";

/* same project cards as the home page: .dh shows at >= 768px, .mh at <= 767px */
export default function ProjectList() {
  return (
    <div className="work__new">
      <div className="dh">
        <DesktopWork className="dh-sec dh-work dh-work--page" />
      </div>
      <div className="mh">
        <MobileWork />
      </div>
    </div>
  );
}
