import { LessonContent } from '../types/civics';
import { CH01_LESSON, CH01_TOPIC_ID } from './chapters/ch01_historical_background';
import { CH02_LESSON, CH02_TOPIC_ID } from './chapters/ch02_declaration_of_independence';
import { CH03_LESSON, CH03_TOPIC_ID } from './chapters/ch03_national_idea';
import { CH04_LESSON, CH04_TOPIC_ID } from './chapters/ch04_desired_character';
import { CH05_LESSON, CH05_TOPIC_ID } from './chapters/ch05_jewish_characteristics';
import { CH06_LESSON, CH06_TOPIC_ID } from './chapters/ch06_israel_diaspora';
import { CH07_LESSON, CH07_TOPIC_ID } from './chapters/ch07_minorities';
import { CH08_LESSON, CH08_TOPIC_ID } from './chapters/ch08_national_cleavage';
import { CH09_LESSON, CH09_TOPIC_ID } from './chapters/ch09_what_is_democracy';
import { CH11_LESSON, CH11_TOPIC_ID } from './chapters/ch11_political_culture';
import { CH12_LESSON, CH12_TOPIC_ID } from './chapters/ch12_majority_rule';
import { CH13_LESSON, CH13_TOPIC_ID } from './chapters/ch13_human_rights';
import { CH14_LESSON, CH14_TOPIC_ID } from './chapters/ch14_political_rights';
import { CH15_LESSON, CH15_TOPIC_ID } from './chapters/ch15_group_rights';
import { CH16_LESSON, CH16_TOPIC_ID } from './chapters/ch16_duties_and_clashes';
import { CH17_LESSON, CH17_TOPIC_ID } from './chapters/ch17_socio_economic';
import { CH19_LESSON, CH19_TOPIC_ID } from './chapters/ch19_limitation_of_power';
import { CH20_LESSON, CH20_TOPIC_ID } from './chapters/ch20_rule_of_law';
import { CH21_LESSON, CH21_TOPIC_ID } from './chapters/ch21_defensive_democracy';
import { CH22_LESSON, CH22_TOPIC_ID } from './chapters/ch22_security_and_democracy';
import { CH23_LESSON, CH23_TOPIC_ID } from './chapters/ch23_constitutional_foundations';
import { CH24_LESSON, CH24_TOPIC_ID } from './chapters/ch24_constitutional_revolution';
import { CH25_LESSON, CH25_TOPIC_ID } from './chapters/ch25_legislative_branch';
import { CH26_LESSON, CH26_TOPIC_ID } from './chapters/ch26_executive_branch';
import { CH27_LESSON, CH27_TOPIC_ID } from './chapters/ch27_judicial_branch';
import { CH28_LESSON, CH28_TOPIC_ID } from './chapters/ch28_cluster_jewish_world';
import { CH29_LESSON, CH29_TOPIC_ID } from './chapters/ch29_cluster_media_politics';
import { CH30_LESSON, CH30_TOPIC_ID } from './chapters/ch30_cluster_elections_parties';
import { CH31_LESSON, CH31_TOPIC_ID } from './chapters/ch31_cluster_citizen_oversight';
import { CH32_LESSON, CH32_TOPIC_ID } from './chapters/ch32_cluster_local_government';

export const VERIFIED_LESSONS: Record<string, LessonContent> = {
  [CH01_TOPIC_ID]: CH01_LESSON,
  [CH02_TOPIC_ID]: CH02_LESSON,
  [CH03_TOPIC_ID]: CH03_LESSON,
  [CH04_TOPIC_ID]: CH04_LESSON,
  [CH05_TOPIC_ID]: CH05_LESSON,
  [CH06_TOPIC_ID]: CH06_LESSON,
  [CH07_TOPIC_ID]: CH07_LESSON,
  [CH08_TOPIC_ID]: CH08_LESSON,
  [CH09_TOPIC_ID]: CH09_LESSON,
  [CH11_TOPIC_ID]: CH11_LESSON,
  [CH12_TOPIC_ID]: CH12_LESSON,
  [CH13_TOPIC_ID]: CH13_LESSON,
  [CH14_TOPIC_ID]: CH14_LESSON,
  [CH15_TOPIC_ID]: CH15_LESSON,
  [CH16_TOPIC_ID]: CH16_LESSON,
  [CH17_TOPIC_ID]: CH17_LESSON,
  [CH19_TOPIC_ID]: CH19_LESSON,
  [CH20_TOPIC_ID]: CH20_LESSON,
  [CH21_TOPIC_ID]: CH21_LESSON,
  [CH22_TOPIC_ID]: CH22_LESSON,
  [CH23_TOPIC_ID]: CH23_LESSON,
  [CH24_TOPIC_ID]: CH24_LESSON,
  [CH25_TOPIC_ID]: CH25_LESSON,
  [CH26_TOPIC_ID]: CH26_LESSON,
  [CH27_TOPIC_ID]: CH27_LESSON,
  [CH28_TOPIC_ID]: CH28_LESSON,
  [CH29_TOPIC_ID]: CH29_LESSON,
  [CH30_TOPIC_ID]: CH30_LESSON,
  [CH31_TOPIC_ID]: CH31_LESSON,
  [CH32_TOPIC_ID]: CH32_LESSON,
};
