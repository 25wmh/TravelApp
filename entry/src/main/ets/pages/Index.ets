import { AppColors } from '../common/AppColors';
import { HomeTab } from '../components/HomeTab';
import { DiscoverTab } from '../components/DiscoverTab';
import { TripTab } from '../components/TripTab';
import { ProfileTab } from '../components/ProfileTab';

@Entry
@Component
struct Index {
  @State currentIndex: number = 0;

  @Builder
  tabBuilder(index: number, title: string, icon: string) {
    Column() {
      Text(icon)
        .fontSize(this.currentIndex === index ? 22 : 20)
      Text(title)
        .fontSize(11)
        .fontWeight(this.currentIndex === index ? FontWeight.Medium : FontWeight.Normal)
        .fontColor(this.currentIndex === index ? AppColors.Primary : AppColors.TextSub)
        .margin({ top: 3 })
    }
    .width('100%')
    .height('100%')
    .justifyContent(FlexAlign.Center)
  }

  build() {
    Tabs({ barPosition: BarPosition.End, index: this.currentIndex }) {
      TabContent() {
        HomeTab()
      }.tabBar(this.tabBuilder(0, '首页', '🏠'))

      TabContent() {
        DiscoverTab()
      }.tabBar(this.tabBuilder(1, '发现', '🧭'))

      TabContent() {
        TripTab()
      }.tabBar(this.tabBuilder(2, '行程', '🧳'))

      TabContent() {
        ProfileTab()
      }.tabBar(this.tabBuilder(3, '我的', '👤'))
    }
    .onChange((index: number) => {
      this.currentIndex = index;
    })
    .barHeight(58)
    .width('100%')
    .height('100%')
    .backgroundColor(AppColors.Background)
  }
}
