import { Link } from "react-router-dom"; // this lets the page link back to the chat page
import "./About.css"; // this brings in the about page styling

// this is the list for the timeline
const timeline = [
  { date: "1891", title: "The first act", text: "In New York, Harry and his friend Jacob Hyman formed The Brothers Houdini." },
  { date: "1899", title: "A bigger stage", text: "Manager Martin Beck saw Houdini's handcuff act and booked him for major American variety theatres." },
  { date: "1900", title: "Touring Britain", text: "Harry and Bess arrived without bookings. He secured shows in England, Scotland and Wales." },
  { date: "1904", title: "The Mirror cuffs", text: "A London newspaper supplied the cuffs. Its readers learned of the escape the next morning." },
  { date: "1910", title: "Houdini takes flight", text: "On 18 March he flew a biplane at Diggers Rest, earning a trophy from the Aerial League of Australia." },
  { date: "1912", title: "The Water Torture Cell", text: "In Berlin he unveiled his upside-down escape from a glass-fronted tank of water." },
  { date: "1917", title: "Leading magicians", text: "He was president of the Society of American Magicians until 1926 and recruited local clubs across the US." },
  { date: "1918", title: "Silent cinema", text: "Houdini played Quentin Locke in The Master Mystery, a screen adventure told in 15 episodes." },
  { date: "1924", title: "Inside the séance", text: "His book A Magician Among the Spirits exposed how mediums faked “spirit” fingerprints." },
];

// this is the list of sources for the bottom of the page
const sources = [
  { name: "Harry Ransom Center", link: "https://research.hrc.utexas.edu/fasearch/findingAid.cfm?eadid=01275" },
  { name: "Library of Congress", link: "https://loc.gov/loc/lcib/970224/houdini.html" },
  { name: "PBS American Experience", link: "https://www.pbs.org/wgbh/americanexperience/features/houdini-timeline/" },
  { name: "Daily Illustrated Mirror, 1904", link: "https://upload.wikimedia.org/wikipedia/commons/c/ce/The_Adventurous_life_of_a_versatile_artist-_Houdini_%28IA_adventurouslifeo00houdrich%29.pdf#page=22" },
  { name: "American National Biography", link: "https://academic.oup.com/american-national-biography/reference/63042/reference-article-abstract/570419320?redirectedFrom=fulltext" },
  { name: "HistoryLink", link: "https://www.historylink.org/file/10166" },
  { name: "The Billboard, 1921", link: "https://upload.wikimedia.org/wikipedia/commons/7/76/The_Billboard_1921-12-17-_Vol_33_Iss_51_%28IA_sim_billboard_1921-12-17_33_51%29.pdf#page=10" },
  { name: "Museums Victoria", link: "https://collections.museumsvictoria.com.au/articles/3706" },
  { name: "Houdini's 1924 book", link: "https://www.gutenberg.org/files/66451/66451-h/66451-h.htm" },
];

function About() {
  return (
    <div className="about">
      {/* this is the for the left side of the page */}
      <div className="about-left">
        <p className="about-label">ABOUT</p>
        <h2 className="about-title">Harry Houdini</h2>
        <p className="about-intro">
          Houdini grew up in a poor immigrant family. As an escape artist, illusionist and showman,
          he drew crowds worldwide and became one of American vaudeville's highest-paid performers.
        </p>

        <h3>Where it all started</h3>
        <div className="about-box">
          <p>
            At four, Erik Weisz moved to Wisconsin. His father sold part of his library to get by.
            As a teenager he took up magic in New York. In Metamorphosis, he and his wife Bess
            appeared to swap places in a locked trunk. Their poster promised a three-second switch.
          </p>
          <a href="https://www.wildabouthoudini.com/p/metamorphosis.html">See more about Harry and Bess's Metamorphosis...</a>
        </div>

        <h3>Harry at a glance</h3>
        <p>
          <a href="https://upload.wikimedia.org/wikipedia/commons/7/76/The_Billboard_1921-12-17-_Vol_33_Iss_51_%28IA_sim_billboard_1921-12-17_33_51%29.pdf#page=10">$25,000 for nine weeks</a> - his 1921 vaudeville booking.
        </p>

        {/* this should make the offstage and onstage boxes side by side */}
        <div className="glance-row">
          <div className="about-box">
            <p className="about-label">OFFSTAGE</p>
            <h4>Erik Weisz</h4>
            <p>Also known as Ehrich Weiss.</p>
            <p><strong>Born 24 March 1874</strong><br />Budapest, Hungary</p>
            <p><strong>Died 31 October 1926</strong><br />Detroit, aged 52</p>
          </div>

          <div className="about-box">
            <p className="about-label">ONSTAGE</p>
            <h4>Harry Houdini</h4>
            <p>His name honoured French magician Jean-Eugène Robert-Houdin.</p>
            <p>His wife and stage partner was Beatrice “Bess” Rahner.</p>
          </div>
        </div>

        <h3>The afternoon London waited</h3>
        <div className="about-box">
          <p className="about-label">17 MARCH 1904 • LONDON HIPPODROME</p>
          <p>
            A reporter from the Daily Illustrated Mirror fastened the cuffs. Houdini stepped into a
            cabinet while the band played. At 22 minutes his head appeared. The crowd cheered. He was
            still in cuffs and wanted to see the lock in the light.
          </p>
          <p>
            The paper timed his escape at 70 minutes. When Houdini emerged holding the cuffs, the men
            judging the challenge carried him around the arena on their shoulders.
          </p>
          <a href="https://upload.wikimedia.org/wikipedia/commons/c/ce/The_Adventurous_life_of_a_versatile_artist-_Houdini_%28IA_adventurouslifeo00houdrich%29.pdf#page=22">Read the 1904 newspaper account</a>
        </div>
      </div>

      {/* this is the right side of the page with the timeline bit*/}
      <div className="about-right">
        <h2>Timeline</h2>

        {timeline.map((event, index) => (
          <div key={index} className="timeline-item">
            <span className="timeline-date">{event.date}</span>
            <h4>{event.title}</h4>
            <p>{event.text}</p>
          </div>
        ))}

        <p className="about-label">TRY ASKING IN CHAT</p>
        <p>
          Explore his life here, or <Link to="/">chat with Houdini</Link> about his career and the
          escapes that made him famous.
        </p>
        <p><em>“How did your escape act begin?”</em></p>
      </div>

      {/* this goes along the bottom of the whole page */}
      <div className="about-footer">
        <p className="about-label">HISTORICAL SOURCES</p>
        {sources.map((source, index) => (
          <a key={index} href={source.link}>{source.name}</a>
        ))}
      </div>
    </div>
  );
}

export default About;