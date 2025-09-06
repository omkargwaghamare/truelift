import React from "react";
import "./Resources.css";
import { Image as ImageIcon, ArrowRight } from 'lucide-react';


const Resources = () => {
  return (
    <div className="resources-page">

      {/* Articles Section */}
      <section className="resources-section">
        <h2 className="section-title">Articles</h2>
        <div className="resources-grid">

          {/* Card 1 */}
          <div className="resource-card">
            <div className="card-image-wrapper">
              <ImageIcon size={48} className="image-icon" />
            </div>
            <div className="text-content">
              <h3>Driving ROI Innovation with Nielsen</h3>
              <p>
                Pratham led Meta’s partnership with Nielsen to build India’s first
                custom MMM solution. This helped PMCG brands measure ROI across
                channels.
              </p>
              <small>Published on July 09, 2019</small>
              <p><strong>Pratham Hegde</strong>, Founder & CEO</p>
              <a href="/" className="read-link">Read full article <ArrowRight size={16} /></a>
            </div>
          </div>

          {/* Card 2 */}
          <div className="resource-card">
            <div className="card-image-wrapper">
              <ImageIcon size={48} className="image-icon" />
            </div>
            <div className="text-content">
              <h3>Measuring True Impact</h3>
              <p>
                It has always been a marketer’s dream to be able to quantify the
                impact of campaigns beyond vanity metrics.
              </p>
              <small>Published on October 03, 2018</small>
              <p><strong>Pratham Hegde</strong>, Founder & CEO</p>
              <a href="/" className="read-link">Read full article <ArrowRight size={16} /></a>
            </div>
          </div>

          {/* Card 3 */}
          <div className="resource-card">
            <div className="card-image-wrapper">
              <ImageIcon size={48} className="image-icon" />
            </div>
            <div className="text-content">
              <h3>Shaping Marketing Science at Meta India</h3>
              <p>
                In an exclusive interview, Pratham shares how Meta leverages data
                science for marketing measurement.
              </p>
              <small>Published on October 24, 2018</small>
              <p><strong>Pratham Hegde</strong>, Founder & CEO</p>
              <a href="/" className="read-link">Read full article <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="resources-section">
        <h2 className="section-title">Videos</h2>
        <div className="resources-grid">
          {/* Video Card 1 */}
          <div className="resource-card">
            <div className="card-image-wrapper">
              <img src="https://truelift.ai/assets/video-one-DqIxfqtD.png" alt="Measure What Matters" />
            </div>
            <div className="text-content">
              <h3>Measure What Matters</h3>
              <p>
                “Measure What Matters” explores why modern marketers must go
                beyond vanity metrics to focus on meaningful outcomes.
              </p>
              <small>Uploaded on March 04, 2018</small>
              <a href="https://youtu.be/qexNimo4lBY?si=P7S8R_Ijdn1k2LSM" className="read-link">YouTube link <ArrowRight size={16} /></a>
            </div>
          </div>

          {/* Video Card 2 */}
          <div className="resource-card">
            <div className="card-image-wrapper">
              <img src="https://truelift.ai/assets/video-two-W_5lL9OQ.png" alt="Rethinking Digital Measurement" />
            </div>
            <div className="text-content">
              <h3>Rethinking Digital Measurement</h3>
              <p>
                This talk unpacks the limitations of traditional metrics in digital
                marketing and introduces a more holistic framework.
              </p>
              <small>Uploaded on July 24, 2017</small>
              <a href="https://youtu.be/-ho-wrgbJto?si=cmcVRIt8K5rPj0pO" className="read-link">YouTube link <ArrowRight size={16} /></a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;

