import Page from "../components/Page";
import DesertNeedleScene from "../components/DesertNeedleScene";
import SignatureMark from "../components/SignatureMark";

export default function About() {
  return (
    <Page title={<><span className="title-cap">A</span>bout <em>me.</em></>} thaiTitle={<>เกี่ยวกับ <span>ฉัน</span></>} index="01">
      <div className="split about-story">
        <DesertNeedleScene />
        <div className="content">
          <h2>Technical foundations gave me confidence. <em>Service experience gave me perspective.</em></h2>
          <p>I studied Computer Science at Assumption University for three years and left before completing the degree. My coursework covered programming and problem solving, and it still helps me make sense of new tools.</p>
          <p>During Work &amp; Travel in 2023, I worked at Dollywood in the United States. I helped guests rent scooters, explained safe operation, processed bookings, and kept rental records.</p>
          <p>I have also worked front-of-house at a family restaurant. I learned to keep track of requests, help teammates, and stay friendly when several things needed attention at once.</p>
        </div>
      </div>
      <div className="about-signoff">
        <blockquote className="quote">“Being new to something is not a weakness. It’s a reason to learn faster.”</blockquote>
        <SignatureMark className="about-signature" holdMs={7000} />
      </div>
    </Page>
  );
}
