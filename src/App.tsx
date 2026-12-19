import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Welcome } from './pages/Welcome'
import { SayHome, SayPractice } from './pages/play/SayIt'
import { ListenHome, ListenGame } from './pages/play/Listen'
import { WordsHome, WordsCategory } from './pages/play/Words'
import { FollowHome, FollowGame } from './pages/play/Follow'
import { Sentences } from './pages/play/Sentences'
import { PictureTalk } from './pages/play/PictureTalk'
import { HeSheHome, HeSheGame } from './pages/play/HeShe'
import { ShoppingHome, ShoppingGame } from './pages/play/Shopping'
import { TalkBoard } from './pages/play/TalkBoard'
import { StoriesHome, StoryReader } from './pages/play/Stories'
import { VoiceHome, VoiceGame } from './pages/play/Voice'
import { RhymesHome, RhymeGame } from './pages/play/Rhymes'
import { Feelings } from './pages/play/Feelings'
import { IsIt } from './pages/play/IsIt'
import { Stickers } from './pages/play/Stickers'
import { Gate, GrownRoute } from './pages/grown/Gate'
import { GrownHome } from './pages/grown/GrownHome'
import { StrategiesPage, StrategyPage } from './pages/grown/Strategies'
import { RoutinesPage } from './pages/grown/Routines'
import { ProgressPage } from './pages/grown/Progress'
import { MilestonesPage } from './pages/grown/Milestones'
import { SettingsPage } from './pages/grown/Settings'
import { AboutPage } from './pages/grown/About'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/" element={<Home />} />
          <Route path="/say" element={<SayHome />} />
          <Route path="/say/:id" element={<SayPractice />} />
          <Route path="/listen" element={<ListenHome />} />
          <Route path="/listen/:id" element={<ListenGame />} />
          <Route path="/words" element={<WordsHome />} />
          <Route path="/words/:id" element={<WordsCategory />} />
          <Route path="/follow" element={<FollowHome />} />
          <Route path="/follow/:level" element={<FollowGame />} />
          <Route path="/sentences" element={<Sentences />} />
          <Route path="/picture" element={<PictureTalk />} />
          <Route path="/heshe" element={<HeSheHome />} />
          <Route path="/heshe/:id" element={<HeSheGame />} />
          <Route path="/shop" element={<ShoppingHome />} />
          <Route path="/shop/:level" element={<ShoppingGame />} />
          <Route path="/talk" element={<TalkBoard />} />
          <Route path="/stories" element={<StoriesHome />} />
          <Route path="/stories/:id" element={<StoryReader />} />
          <Route path="/voice" element={<VoiceHome />} />
          <Route path="/voice/:id" element={<VoiceGame />} />
          <Route path="/rhymes" element={<RhymesHome />} />
          <Route path="/rhymes/:id" element={<RhymeGame />} />
          <Route path="/feelings" element={<Feelings />} />
          <Route path="/isit" element={<IsIt />} />
          <Route path="/stickers" element={<Stickers />} />
          <Route path="/gate" element={<Gate />} />
          <Route element={<GrownRoute />}>
            <Route path="/grown" element={<GrownHome />} />
            <Route path="/grown/strategies" element={<StrategiesPage />} />
            <Route path="/grown/strategies/:id" element={<StrategyPage />} />
            <Route path="/grown/routines" element={<RoutinesPage />} />
            <Route path="/grown/progress" element={<ProgressPage />} />
            <Route path="/grown/milestones" element={<MilestonesPage />} />
            <Route path="/grown/settings" element={<SettingsPage />} />
            <Route path="/grown/about" element={<AboutPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
