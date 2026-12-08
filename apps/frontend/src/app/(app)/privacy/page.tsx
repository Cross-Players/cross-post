export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import {
  legalEntity,
  LegalList,
  LegalPageComponent,
  LegalSection,
} from '@gitroom/frontend/components/legal/legal.page.component';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  return {
    title:
      (await searchParams).lang === 'vi'
        ? 'Chính sách bảo mật'
        : 'Privacy Policy',
    description: '',
  };
}

function PrivacyEnglish() {
  return (
    <LegalPageComponent path="/privacy" language="en" title="Privacy Policy">
      <p>
        This policy explains how {legalEntity.name} collects, uses and shares
        information when you use our social media scheduling service (the
        Service).
      </p>
      <LegalSection title="1. Information we collect">
        <LegalList
          items={[
            'Account details: name, email address, company and sign-in information.',
            'Connected accounts: profile information, account identifiers and access tokens from the platforms you connect.',
            'Content: posts, drafts, schedules, comments and media you upload or create.',
            'Platform data: post results and analytics returned by the platforms you connect.',
            'Technical data: IP address, browser type, logs and cookies.',
            'Billing data: if you buy a paid plan, payments are handled by our payment provider and we do not store full card numbers.',
          ]}
        />
      </LegalSection>
      <LegalSection title="2. How we use it">
        <LegalList
          items={[
            'To provide the Service, including publishing your content at the time you choose.',
            'To show analytics and notifications.',
            'To keep the Service secure and fix problems.',
            'To contact you about your account and to meet legal obligations.',
          ]}
        />
      </LegalSection>
      <LegalSection title="3. Sharing">
        <p>We do not sell your personal information. We share it only with:</p>
        <LegalList
          items={[
            'The platforms you connect, to carry out the actions you request.',
            'Service providers that host, store, email, process payments, monitor errors or provide AI features for us.',
            'Members of your team, within your organization.',
            'Authorities, when required by law.',
          ]}
        />
      </LegalSection>
      <LegalSection title="4. Google and YouTube data">
        <p>
          The Service uses YouTube API Services. Information received from
          Google APIs is used only to provide the features you ask for, and its
          use and transfer follow the{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements. See also the{' '}
          <a href="https://policies.google.com/privacy" className="underline">
            Google Privacy Policy
          </a>
          . You can revoke our access at any time from your{' '}
          <a
            href="https://myaccount.google.com/permissions"
            className="underline"
          >
            Google account permissions
          </a>
          .
        </p>
      </LegalSection>
      <LegalSection title="5. Cookies">
        <p>
          We use cookies to keep you signed in and remember preferences such as
          language. Analytics or advertising cookies may be used if enabled on
          this site. You can control cookies in your browser.
        </p>
      </LegalSection>
      <LegalSection title="6. Retention and security">
        <p>
          We keep information while your account is active and as long as needed
          for the purposes above or required by law. We use reasonable measures
          to protect it, but no system is completely secure.
        </p>
      </LegalSection>
      <LegalSection title="7. Data deletion">
        <p>
          You can disconnect a platform account at any time from the Service. To
          delete your account and associated data, including data received from
          Facebook, Instagram, TikTok, Google or any other platform, email{' '}
          {legalEntity.email} from your account email address. We will delete it
          within 30 days, except where the law requires us to keep it.
        </p>
      </LegalSection>
      <LegalSection title="8. Your rights">
        <p>
          Depending on where you live, you may have the right to access,
          correct, export, restrict or delete your personal information. Contact
          us to exercise these rights.
        </p>
      </LegalSection>
      <LegalSection title="9. Changes and contact">
        <p>
          We may update this policy and will change the date above when we do.
          Questions: {legalEntity.name}, {legalEntity.email}.
        </p>
      </LegalSection>
    </LegalPageComponent>
  );
}

function PrivacyVietnamese() {
  return (
    <LegalPageComponent
      path="/privacy"
      language="vi"
      title="Chính sách bảo mật"
    >
      <p>
        Chính sách này giải thích cách {legalEntity.name} thu thập, sử dụng và
        chia sẻ thông tin khi bạn dùng dịch vụ lên lịch đăng bài mạng xã hội của
        chúng tôi (Dịch vụ).
      </p>
      <LegalSection title="1. Thông tin chúng tôi thu thập">
        <LegalList
          items={[
            'Thông tin tài khoản: họ tên, địa chỉ email, công ty và thông tin đăng nhập.',
            'Tài khoản được kết nối: thông tin hồ sơ, mã định danh tài khoản và mã truy cập (access token) từ các nền tảng bạn kết nối.',
            'Nội dung: bài viết, bản nháp, lịch đăng, bình luận và media bạn tải lên hoặc tạo ra.',
            'Dữ liệu từ nền tảng: kết quả đăng bài và số liệu phân tích do các nền tảng bạn kết nối trả về.',
            'Dữ liệu kỹ thuật: địa chỉ IP, loại trình duyệt, nhật ký hệ thống và cookie.',
            'Dữ liệu thanh toán: nếu bạn mua gói trả phí, giao dịch do nhà cung cấp thanh toán xử lý và chúng tôi không lưu đầy đủ số thẻ.',
          ]}
        />
      </LegalSection>
      <LegalSection title="2. Mục đích sử dụng">
        <LegalList
          items={[
            'Cung cấp Dịch vụ, bao gồm đăng nội dung của bạn vào thời điểm bạn chọn.',
            'Hiển thị số liệu phân tích và thông báo.',
            'Bảo đảm an toàn cho Dịch vụ và khắc phục sự cố.',
            'Liên hệ với bạn về tài khoản và thực hiện nghĩa vụ pháp lý.',
          ]}
        />
      </LegalSection>
      <LegalSection title="3. Chia sẻ thông tin">
        <p>
          Chúng tôi không bán thông tin cá nhân của bạn. Chúng tôi chỉ chia sẻ
          với:
        </p>
        <LegalList
          items={[
            'Các nền tảng bạn kết nối, để thực hiện thao tác bạn yêu cầu.',
            'Nhà cung cấp dịch vụ hỗ trợ chúng tôi về máy chủ, lưu trữ, email, thanh toán, giám sát lỗi hoặc tính năng AI.',
            'Các thành viên nhóm trong tổ chức của bạn.',
            'Cơ quan có thẩm quyền, khi pháp luật yêu cầu.',
          ]}
        />
      </LegalSection>
      <LegalSection title="4. Dữ liệu Google và YouTube">
        <p>
          Dịch vụ có sử dụng YouTube API Services. Thông tin nhận từ các API của
          Google chỉ được dùng để cung cấp tính năng bạn yêu cầu, và việc sử
          dụng, chuyển giao thông tin đó tuân theo{' '}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="underline"
          >
            Chính sách dữ liệu người dùng của Google API Services
          </a>
          , bao gồm các yêu cầu Sử dụng hạn chế (Limited Use). Xem thêm{' '}
          <a href="https://policies.google.com/privacy" className="underline">
            Chính sách bảo mật của Google
          </a>
          . Bạn có thể thu hồi quyền truy cập bất cứ lúc nào tại trang{' '}
          <a
            href="https://myaccount.google.com/permissions"
            className="underline"
          >
            quyền của Tài khoản Google
          </a>
          .
        </p>
      </LegalSection>
      <LegalSection title="5. Cookie">
        <p>
          Chúng tôi dùng cookie để duy trì đăng nhập và ghi nhớ tuỳ chọn như
          ngôn ngữ. Cookie phân tích hoặc quảng cáo có thể được dùng nếu trang
          này bật các tính năng đó. Bạn có thể kiểm soát cookie trong trình
          duyệt.
        </p>
      </LegalSection>
      <LegalSection title="6. Lưu giữ và bảo mật">
        <p>
          Chúng tôi lưu thông tin trong thời gian tài khoản còn hoạt động và
          trong thời gian cần thiết cho các mục đích nêu trên hoặc theo yêu cầu
          của pháp luật. Chúng tôi áp dụng các biện pháp hợp lý để bảo vệ thông
          tin, nhưng không hệ thống nào an toàn tuyệt đối.
        </p>
      </LegalSection>
      <LegalSection title="7. Xoá dữ liệu">
        <p>
          Bạn có thể ngắt kết nối tài khoản nền tảng bất cứ lúc nào ngay trong
          Dịch vụ. Để xoá tài khoản và dữ liệu liên quan, bao gồm dữ liệu nhận
          từ Facebook, Instagram, TikTok, Google hoặc nền tảng khác, hãy gửi
          email tới {legalEntity.email} từ địa chỉ email của tài khoản. Chúng
          tôi sẽ xoá trong vòng 30 ngày, trừ phần pháp luật yêu cầu phải lưu
          giữ.
        </p>
      </LegalSection>
      <LegalSection title="8. Quyền của bạn">
        <p>
          Tuỳ theo pháp luật nơi bạn sống, bạn có thể có quyền truy cập, chỉnh
          sửa, xuất, hạn chế xử lý hoặc xoá thông tin cá nhân của mình. Hãy liên
          hệ với chúng tôi để thực hiện các quyền này.
        </p>
      </LegalSection>
      <LegalSection title="9. Thay đổi và liên hệ">
        <p>
          Chúng tôi có thể cập nhật chính sách này và sẽ thay đổi ngày cập nhật
          ở trên. Mọi câu hỏi xin gửi tới {legalEntity.name}, email{' '}
          {legalEntity.email}.
        </p>
      </LegalSection>
    </LegalPageComponent>
  );
}

export default async function Privacy({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  return (await searchParams).lang === 'vi' ? (
    <PrivacyVietnamese />
  ) : (
    <PrivacyEnglish />
  );
}
