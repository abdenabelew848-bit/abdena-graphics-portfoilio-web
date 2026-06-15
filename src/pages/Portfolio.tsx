import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import Section from "@/components/Section";
import PageNav from "@/components/PageNav";

import logoVertical from "@/assets/avp/logo-vertical.png.asset.json";
import flyer1 from "@/assets/avp/flyer-1.png.asset.json";
import flyer2 from "@/assets/avp/flyer-2.png.asset.json";
import studioMockup from "@/assets/avp/studio-mockup.jpg.asset.json";
import social1 from "@/assets/avp/social-1.png.asset.json";
import social2 from "@/assets/avp/social-2.png.asset.json";
import logoIcon from "@/assets/avp/logo-icon.png.asset.json";
import cardFront from "@/assets/avp/card-front.png.asset.json";
import cardBack from "@/assets/avp/card-back.png.asset.json";
import tshirtMockup from "@/assets/avp/tshirt-mockup.jpg.asset.json";

import footballSocialPost from "@/assets/portfolio-extra/football-social-post.png.asset.json";
import fastFoodPost1 from "@/assets/portfolio-extra/fast-food-post-1.png.asset.json";
import fastFoodPost2 from "@/assets/portfolio-extra/fast-food-post-2.png.asset.json";
import abdenaLogoSocialId from "@/assets/portfolio-extra/abdena-logo-social-id.png.asset.json";
import strawberryDrinkAd from "@/assets/portfolio-extra/strawberry-drink-ad.png.asset.json";
import headsetAd from "@/assets/portfolio-extra/headset-ad.png.asset.json";
import campusTripAd from "@/assets/portfolio-extra/campus-trip-ad.png.asset.json";

import ashedyeHolidayAd from "@/assets/portfolio-extra/ashedye-holiday-ad.png.asset.json";

import adwaFestival from "@/assets/portfolio-batch3/adwa-festival.png.asset.json";
import ethiopianLadaTaxi from "@/assets/portfolio-batch3/ethiopian-lada-taxi.png.asset.json";
import churchCeremony from "@/assets/portfolio-batch3/church-ceremony.png.asset.json";
import greenLegacy from "@/assets/portfolio-batch3/green-legacy.png.asset.json";
import justSport from "@/assets/portfolio-batch3/just-sport.png.asset.json";
import ceoCv from "@/assets/portfolio-batch3/ceo-cv.png.asset.json";
import remoteOrder from "@/assets/portfolio-batch3/remote-order.png.asset.json";
import digitalMarketing1 from "@/assets/portfolio-batch3/digital-marketing-1.png.asset.json";
import digitalMarketing2 from "@/assets/portfolio-batch3/digital-marketing-2.png.asset.json";
import watchAd from "@/assets/portfolio-batch3/watch-ad.png.asset.json";

import charisCedarine from "@/assets/portfolio-batch4/charis-cedarine-smp.png.asset.json";
import daladalaSmart from "@/assets/portfolio-batch4/daladala-smart-smp.png.asset.json";
import abdenaCv from "@/assets/portfolio-batch4/abdena-cv.png.asset.json";
import mellaLogo from "@/assets/portfolio-batch4/mella-logo.png.asset.json";
import mellaShoes from "@/assets/portfolio-batch4/mella-shoes-smp.png.asset.json";
import mellaRedShoe from "@/assets/portfolio-batch4/mella-red-shoe-smp.png.asset.json";
import xtLogo from "@/assets/portfolio-batch4/xt-logo.png.asset.json";
import adamTurakiLogo from "@/assets/portfolio-batch4/adam-turaki-logo.png.asset.json";
import ak47Logo from "@/assets/portfolio-batch4/ak47-logo.png.asset.json";

import salemIbrahimLogo from "@/assets/portfolio-batch5/salem-ibrahim-logo.png.asset.json";
import abdenaInnovatesLogo from "@/assets/portfolio-batch5/abdena-innovates-logo.png.asset.json";
import abdenaInnovatesMockup from "@/assets/portfolio-batch5/abdena-innovates-mockup.png.asset.json";
import clearLedgerMockup from "@/assets/portfolio-batch5/clear-ledger-mockup.png.asset.json";
import zinaLogisticsMockup from "@/assets/portfolio-batch5/zina-logistics-mockup.png.asset.json";
import mavoraDigitalMockup from "@/assets/portfolio-batch5/mavora-digital-mockup.png.asset.json";
import tecronMockup from "@/assets/portfolio-batch5/tecron-mockup.png.asset.json";
import graphshopTrifold from "@/assets/portfolio-batch5/graphshop-trifold-template.png.asset.json";
import benCreativeStationary from "@/assets/portfolio-batch5/ben-creative-stationary.png.asset.json";
import beatlesCoverArt from "@/assets/portfolio-batch5/beatles-cover-art.png.asset.json";

import abdenaCardBack from "@/assets/portfolio-batch6/abdena-card-back.png.asset.json";
import abdenaCardFront from "@/assets/portfolio-batch6/abdena-card-front.png.asset.json";
import thumbSocialAnxiety from "@/assets/portfolio-batch6/thumb-social-anxiety.png.asset.json";
import thumbAdonayBerhane from "@/assets/portfolio-batch6/thumb-adonay-berhane.png.asset.json";
import thumbWhatAreTheyHiding from "@/assets/portfolio-batch6/thumb-what-are-they-hiding.png.asset.json";
import thumbTradeSmarter from "@/assets/portfolio-batch6/thumb-trade-smarter.png.asset.json";
import thumbMoneyAi from "@/assets/portfolio-batch6/thumb-money-ai.png.asset.json";
import thumbHeresNow from "@/assets/portfolio-batch6/thumb-heres-now.png.asset.json";
import thumbEthiopiaMystery from "@/assets/portfolio-batch6/thumb-ethiopia-mystery.png.asset.json";
import thumbTsihonSerawit from "@/assets/portfolio-batch6/thumb-tsihon-serawit.png.asset.json";


const featuredProject = {
  client: "Africa Video Production",
  tagline: "Your Vision, Our Lens — full brand identity package",
  items: [
    { title: "Vertical Logo Layout", category: "Logo Design", img: logoVertical.url },
    { title: "Flyer Poster — Edition 1", category: "Flyer / Poster", img: flyer1.url },
    { title: "Flyer Poster — Edition 2", category: "Flyer / Poster", img: flyer2.url },
    { title: "Studio Mockup Presentation", category: "Brand Mockup", img: studioMockup.url },
    { title: "Social Media Post — Instagram / TikTok / Facebook", category: "Social Media", img: social1.url },
    { title: "Social Media Post — Alt Version", category: "Social Media", img: social2.url },
    { title: "Icon-only Logo Mark", category: "Logo Design", img: logoIcon.url },
    { title: "Business Card — Front", category: "Business Card", img: cardFront.url },
    { title: "Business Card — Back", category: "Business Card", img: cardBack.url },
    { title: "Branded T-Shirt Mockup", category: "Apparel Mockup", img: tshirtMockup.url },
  ],
};

const moreWorks = [
  { title: "Telegram Football Club Post", category: "Social Media Post", img: footballSocialPost.url },
  { title: "Fast Food Advertisement — Version 1", category: "TikTok / Social Media", img: fastFoodPost1.url },
  { title: "Fast Food Advertisement — Version 2", category: "TikTok / Social Media", img: fastFoodPost2.url },
  { title: "Abdena Graphics Logo", category: "Brand Identity", img: abdenaLogoSocialId.url },
  { title: "Strawberry Drink Advertisement", category: "Social Media Poster", img: strawberryDrinkAd.url },
  { title: "Headset Advertisement", category: "Social Media Poster", img: headsetAd.url },
  { title: "Campus Trip Promotion", category: "Online Advertisement", img: campusTripAd.url },
  
  { title: "Ashedye Holiday Advertisement", category: "Instagram / Facebook / Telegram / X", img: ashedyeHolidayAd.url },
  { title: "Adwa Victory Festival Post", category: "Social Media Poster", img: adwaFestival.url },
  { title: "Ethiopian Classic Lada Taxi Poster", category: "Social Media Poster", img: ethiopianLadaTaxi.url },
  { title: "Church Ceremony Post", category: "Social Media Poster", img: churchCeremony.url },
  { title: "Green Legacy Campaign Post", category: "Social Media Poster", img: greenLegacy.url },
  { title: "JUST Sport Advertisement", category: "Social Media Poster", img: justSport.url },
  { title: "CEO Diploma CV Poster", category: "Remote Client Work", img: ceoCv.url },
  { title: "Remote Order — Together Serving", category: "Remote Client Poster", img: remoteOrder.url },
  { title: "Digital Marketing Ad — Edition 1", category: "Digital Marketing", img: digitalMarketing1.url },
  { title: "Digital Marketing Ad — Edition 2", category: "Digital Marketing", img: digitalMarketing2.url },
  { title: "Premium Classic Watch Advertisement", category: "Product Advertisement", img: watchAd.url },
  { title: "Charis Cedarine Protocol — Brand Social Set", category: "Remote Client / Social Media", img: charisCedarine.url },
  { title: "DalaDala Smart — Transport App Ad", category: "Remote Client / Social Media", img: daladalaSmart.url },
  { title: "Abdena Belew — Graphic Designer CV", category: "Personal CV Design", img: abdenaCv.url },
  { title: "Mella Marketing — Brand Logo", category: "Shou Shop / Logo Design", img: mellaLogo.url },
  { title: "Mella Market — Exclusive Shoes Promo", category: "Shou Shop / Social Media Poster", img: mellaShoes.url },
  { title: "Mella Market — 50% Discount Promo", category: "Shou Shop / Social Media Poster", img: mellaRedShoe.url },
  { title: "XT — Logo Design", category: "Brand Logo", img: xtLogo.url },
  { title: "Adam Turaki — Logo Design", category: "Brand Logo", img: adamTurakiLogo.url },
  { title: "AK 47 — Logo Design", category: "Brand Logo", img: ak47Logo.url },
  { title: "Salem Ibrahim Essa — Personal Logo", category: "Logo Design", img: salemIbrahimLogo.url },
  { title: "Abdena Innovates — Brand Logo", category: "Personal Brand / Logo Design", img: abdenaInnovatesLogo.url },
  { title: "Abdena Innovates — Logo Mockup", category: "Personal Brand / Mockup", img: abdenaInnovatesMockup.url },
  { title: "Clear Ledger Accounting — Logo Mockup", category: "Brand Identity Mockup", img: clearLedgerMockup.url },
  { title: "Zina Logistics Ltd. — Logo Mockup", category: "Brand Identity Mockup", img: zinaLogisticsMockup.url },
  { title: "Mavora Digital — Brand Identity Mockup", category: "Brand Identity Mockup", img: mavoraDigitalMockup.url },
  { title: "Tecron — Brand Identity Mockup", category: "Brand Identity Mockup", img: tecronMockup.url },
  { title: "Graphshop — Trifold Brochure Template", category: "Print Template", img: graphshopTrifold.url },
  { title: "Ben Creative Agency — Stationary Template", category: "Stationary Template", img: benCreativeStationary.url },
  { title: "The Beatles — Cover Art", category: "Cover Art", img: beatlesCoverArt.url },

  { title: "Abdena Graphics — Business Card (Back)", category: "Business Card", img: abdenaCardBack.url },
  { title: "Abdena Graphics — Business Card (Front)", category: "Business Card", img: abdenaCardFront.url },
  { title: "Social Anxiety — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbSocialAnxiety.url },
  { title: "Adonay Berhane Interview — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbAdonayBerhane.url },
  { title: "What Are They Hiding — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbWhatAreTheyHiding.url },
  { title: "Trade Smarter, Not Harder — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbTradeSmarter.url },
  { title: "3 Unexpected Ways to Make Money With AI — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbMoneyAi.url },
  { title: "Here's Now — Sales Story YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbHeresNow.url },
  { title: "Ethiopia Mystery — YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbEthiopiaMystery.url },
  { title: "Tsihon Serawit — Gospel Music YouTube Thumbnail", category: "YouTube Thumbnail", img: thumbTsihonSerawit.url },
];

const Portfolio = () => {
  return (
    <Layout>
      <Section>
        <div className="text-center mb-14">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Portfolio</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">My Work</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Brand identity projects, advertising posters, and social media designs presented in the order you shared.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-2xl p-6 sm:p-8 mb-10"
        >
          <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">Featured Project</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">{featuredProject.client}</h2>
          <p className="text-muted-foreground mt-2">{featuredProject.tagline}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {featuredProject.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="aspect-square overflow-hidden bg-background">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-border">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-display font-semibold text-sm">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-2">More Portfolio Works</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Social Media & Advertisement Designs</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Starting from the second uploaded image, these are added in the same sequence you described.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {moreWorks.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group relative bg-card border border-border rounded-xl overflow-hidden"
            >
              <div className="aspect-square overflow-hidden bg-background">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-border">
                <p className="text-primary text-xs font-semibold uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-display font-semibold text-sm">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        <PageNav />
      </Section>
    </Layout>
  );
};

export default Portfolio;

