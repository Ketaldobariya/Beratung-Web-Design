import React from "react";
import EnergieoptimierungSection from "./energieoptimierungSection";
import EffektiveText from "./effektiveText";
import TextboxAlignment from "./textboxAlignment";
import Uber from "./uber";
import Leistungen from "./leistungen";
import Wusstest from "./wusstest";
import Unserteam from "./unserTeam";
export default function Homepage() {
  return (
    <div>
      <EnergieoptimierungSection/>
      <EffektiveText/>
      <TextboxAlignment/>
      <Uber/>
      <Leistungen/>
      <Wusstest/>
      <Unserteam/>
    </div>
  );
}