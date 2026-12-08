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
        ? 'Điều khoản dịch vụ'
        : 'Terms of Service',
    description: '',
  };
}

function TermsEnglish() {
  return (
    <LegalPageComponent path="/terms" language="en" title="Terms of Service">
      <p>
        These terms govern your use of the social media scheduling service
        operated by {legalEntity.name} (the Service). By creating an account or
        using the Service, you agree to these terms.
      </p>
      <LegalSection title="1. The Service">
        <p>
          The Service lets you create, schedule and publish content to the
          social media and chat accounts you connect, manage media, work with a
          team and view analytics.
        </p>
      </LegalSection>
      <LegalSection title="2. Your account">
        <LegalList
          items={[
            'You must provide accurate information and keep your login credentials secure.',
            'You are responsible for all activity under your account, including activity of the team members you invite.',
            'You must be old enough to form a binding contract and to use each platform you connect.',
          ]}
        />
      </LegalSection>
      <LegalSection title="3. Connected platforms">
        <p>
          When you connect a third-party account, you authorize the Service to
          access it and act on your behalf within the permissions you grant. You
          must also follow the terms of each platform you connect. If you
          connect YouTube, you agree to the{' '}
          <a href="https://www.youtube.com/t/terms" className="underline">
            YouTube Terms of Service
          </a>
          . Third-party platforms can change or restrict their APIs at any time,
          and we are not responsible for those platforms.
        </p>
      </LegalSection>
      <LegalSection title="4. Your content">
        <p>
          You keep ownership of your content. You give us a limited license to
          store, process and transmit it only as needed to provide the Service.
          You confirm that you have the rights to everything you upload or
          publish.
        </p>
      </LegalSection>
      <LegalSection title="5. Acceptable use">
        <p>You may not use the Service to:</p>
        <LegalList
          items={[
            'Publish unlawful, hateful, deceptive or infringing content.',
            'Send spam or manipulate engagement on any platform.',
            'Access accounts or data without permission.',
            'Disrupt, overload or probe the security of the Service.',
          ]}
        />
      </LegalSection>
      <LegalSection title="6. Paid plans">
        <p>
          If you buy a paid plan, the price, billing period and renewal terms
          are shown before you pay. Subscriptions renew until cancelled. Refunds
          are provided only where required by law or stated at the time of
          purchase.
        </p>
      </LegalSection>
      <LegalSection title="7. Suspension and termination">
        <p>
          You can stop using the Service at any time. We may suspend or
          terminate accounts that break these terms or put the Service or others
          at risk.
        </p>
      </LegalSection>
      <LegalSection title="8. Disclaimer and liability">
        <p>
          The Service is provided as is, without warranties. We do not guarantee
          that every post will be published on time or at all. To the extent
          permitted by law, we are not liable for indirect or consequential
          damages, and our total liability is limited to the amount you paid us
          in the 12 months before the claim.
        </p>
      </LegalSection>
      <LegalSection title="9. Changes and governing law">
        <p>
          We may update these terms and will change the date above when we do.
          Continued use means you accept the updated terms. These terms are
          governed by the laws of Vietnam.
        </p>
      </LegalSection>
      <LegalSection title="10. Contact">
        <p>
          Questions about these terms: {legalEntity.name}, {legalEntity.email}.
        </p>
      </LegalSection>
    </LegalPageComponent>
  );
}

function TermsVietnamese() {
  return (
    <LegalPageComponent path="/terms" language="vi" title="Điều khoản dịch vụ">
      <p>
        Các điều khoản này điều chỉnh việc bạn sử dụng dịch vụ lên lịch đăng bài
        mạng xã hội do {legalEntity.name} vận hành (Dịch vụ). Khi tạo tài khoản
        hoặc sử dụng Dịch vụ, bạn đồng ý với các điều khoản này.
      </p>
      <LegalSection title="1. Dịch vụ">
        <p>
          Dịch vụ cho phép bạn soạn, lên lịch và đăng nội dung lên các tài khoản
          mạng xã hội và ứng dụng nhắn tin mà bạn kết nối, quản lý thư viện
          media, làm việc theo nhóm và xem số liệu phân tích.
        </p>
      </LegalSection>
      <LegalSection title="2. Tài khoản của bạn">
        <LegalList
          items={[
            'Bạn phải cung cấp thông tin chính xác và giữ an toàn thông tin đăng nhập.',
            'Bạn chịu trách nhiệm về mọi hoạt động trong tài khoản của mình, kể cả hoạt động của các thành viên nhóm do bạn mời.',
            'Bạn phải đủ tuổi để giao kết hợp đồng và để sử dụng từng nền tảng mà bạn kết nối.',
          ]}
        />
      </LegalSection>
      <LegalSection title="3. Nền tảng được kết nối">
        <p>
          Khi kết nối tài khoản của bên thứ ba, bạn cho phép Dịch vụ truy cập và
          thay mặt bạn thực hiện thao tác trong phạm vi quyền bạn đã cấp. Bạn
          cũng phải tuân thủ điều khoản của từng nền tảng được kết nối. Nếu kết
          nối YouTube, bạn đồng ý với{' '}
          <a href="https://www.youtube.com/t/terms" className="underline">
            Điều khoản dịch vụ của YouTube
          </a>
          . Các nền tảng bên thứ ba có thể thay đổi hoặc hạn chế API bất cứ lúc
          nào, và chúng tôi không chịu trách nhiệm về các nền tảng đó.
        </p>
      </LegalSection>
      <LegalSection title="4. Nội dung của bạn">
        <p>
          Bạn giữ quyền sở hữu đối với nội dung của mình. Bạn cấp cho chúng tôi
          quyền sử dụng giới hạn để lưu trữ, xử lý và truyền tải nội dung, chỉ
          trong mức cần thiết để cung cấp Dịch vụ. Bạn cam đoan có đầy đủ quyền
          đối với mọi nội dung bạn tải lên hoặc đăng.
        </p>
      </LegalSection>
      <LegalSection title="5. Sử dụng hợp lệ">
        <p>Bạn không được dùng Dịch vụ để:</p>
        <LegalList
          items={[
            'Đăng nội dung trái pháp luật, kích động thù ghét, lừa dối hoặc xâm phạm quyền của người khác.',
            'Gửi thư rác hoặc thao túng tương tác trên bất kỳ nền tảng nào.',
            'Truy cập tài khoản hoặc dữ liệu khi chưa được phép.',
            'Gây gián đoạn, quá tải hoặc dò quét bảo mật của Dịch vụ.',
          ]}
        />
      </LegalSection>
      <LegalSection title="6. Gói trả phí">
        <p>
          Nếu bạn mua gói trả phí, giá, chu kỳ thanh toán và điều kiện gia hạn
          được hiển thị trước khi bạn thanh toán. Gói đăng ký tự gia hạn cho đến
          khi được huỷ. Việc hoàn tiền chỉ áp dụng khi pháp luật yêu cầu hoặc
          khi được nêu rõ tại thời điểm mua.
        </p>
      </LegalSection>
      <LegalSection title="7. Tạm ngưng và chấm dứt">
        <p>
          Bạn có thể ngừng sử dụng Dịch vụ bất cứ lúc nào. Chúng tôi có thể tạm
          ngưng hoặc chấm dứt các tài khoản vi phạm điều khoản này hoặc gây rủi
          ro cho Dịch vụ hay người khác.
        </p>
      </LegalSection>
      <LegalSection title="8. Miễn trừ và giới hạn trách nhiệm">
        <p>
          Dịch vụ được cung cấp theo hiện trạng, không kèm bảo đảm. Chúng tôi
          không bảo đảm mọi bài viết đều được đăng đúng giờ hoặc đăng thành
          công. Trong phạm vi pháp luật cho phép, chúng tôi không chịu trách
          nhiệm đối với thiệt hại gián tiếp hoặc hệ quả, và tổng trách nhiệm của
          chúng tôi không vượt quá số tiền bạn đã trả trong 12 tháng trước khi
          phát sinh khiếu nại.
        </p>
      </LegalSection>
      <LegalSection title="9. Thay đổi và luật áp dụng">
        <p>
          Chúng tôi có thể cập nhật điều khoản này và sẽ thay đổi ngày cập nhật
          ở trên. Việc tiếp tục sử dụng đồng nghĩa với việc bạn chấp nhận điều
          khoản mới. Điều khoản này được điều chỉnh bởi pháp luật Việt Nam.
        </p>
      </LegalSection>
      <LegalSection title="10. Liên hệ">
        <p>
          Mọi câu hỏi về điều khoản này xin gửi tới {legalEntity.name}, email{' '}
          {legalEntity.email}.
        </p>
      </LegalSection>
    </LegalPageComponent>
  );
}

export default async function Terms({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  return (await searchParams).lang === 'vi' ? (
    <TermsVietnamese />
  ) : (
    <TermsEnglish />
  );
}
