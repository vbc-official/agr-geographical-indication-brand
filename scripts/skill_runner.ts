import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "387",
  "slug": "agr-geographical-indication-brand",
  "title": "Xây dựng thương hiệu đặc sản địa phương và Chỉ dẫn địa lý",
  "description": "Hướng dẫn lựa chọn hình thức bảo hộ sở hữu trí tuệ phù hợp cho đặc sản địa phương (Nhãn hiệu tập thể, Nhãn hiệu chứng nhận hay Chỉ dẫn địa lý), lập bản đồ vùng bảo hộ, quy chế quản lý sử dụng và phát triển thương hiệu nông sản.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Thông tin đặc sản & danh tiếng",
      "detail": "Tên sản phẩm gắn với địa danh, lịch sử hình thành, đặc tính chất lượng khác biệt do điều kiện tự nhiên/con người tạo nên."
    },
    {
      "field": "Phạm vi khu vực địa lý",
      "detail": "Bản đồ hành chính các xã/huyện sản xuất đặc sản, điều kiện thổ nhưỡng, khí hậu đặc trưng."
    },
    {
      "field": "Tổ chức đứng đơn dự kiến",
      "detail": "UBND tỉnh/huyện (đối với GI/Nhãn hiệu chứng nhận) hoặc Hội/Hiệp hội/HTX nông dân (đối với Nhãn hiệu tập thể)."
    },
    {
      "field": "Hệ thống kiểm soát chất lượng",
      "detail": "Tiêu chuẩn kỹ thuật đặc trưng của sản phẩm và cơ chế kiểm tra, cấp tem nhãn cho các hộ sản xuất."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Lựa chọn mô hình bảo hộ SHTT phù hợp năng lực địa phương",
      "actions": [
        "Chọn Chỉ dẫn địa lý (GI) nếu sản phẩm có danh tiếng lịch sử rõ nét và chất lượng đặc thù quyết định bởi điều kiện địa lý (chủ sở hữu là Nhà nước/UBND tỉnh giao tổ chức quản lý).",
        "Chọn Nhãn hiệu chứng nhận (do tổ chức kiểm định/chính quyền nắm giữ, cấp quyền cho mọi hộ đạt chuẩn) hoặc Nhãn hiệu tập thể (do Hội/HTX nắm giữ, chỉ thành viên được dùng)."
      ]
    },
    {
      "stepTitle": "Chứng minh tính chất đặc thù và lập Bản đồ khu vực địa lý",
      "actions": [
        "Thu thập tài liệu lịch sử, kết quả phân tích lý hóa chứng minh sự khác biệt vượt trội của sản phẩm so với cùng loại trồng ở vùng khác.",
        "Khoanh vùng chính xác trên bản đồ địa chính các khu vực được phép mang tên đặc sản."
      ]
    },
    {
      "stepTitle": "Soạn thảo Quy chế quản lý, sử dụng và Hệ thống kiểm soát",
      "actions": [
        "Ban hành Quy chế sử dụng quy định điều kiện cấp quyền sử dụng, quy chuẩn chất lượng sản phẩm, mẫu tem nhãn thống nhất và chế tài thu hồi quyền nếu vi phạm.",
        "Thiết kế Bộ nhận diện thương hiệu (Logo, Slogan, Tem chống hàng giả tích hợp QR) cho đặc sản địa phương."
      ]
    },
    {
      "stepTitle": "Nộp đơn đăng ký bảo hộ tại Cục Sở hữu trí tuệ",
      "actions": [
        "Chuẩn bị bộ hồ sơ theo Thông tư 23/2023/TT-BKHCN (Tờ khai, Bản mô tả tính chất/chất lượng đặc thù, Bản đồ khu vực địa lý, Quy chế sử dụng, văn bản cho phép dùng tên địa danh của UBND cấp tỉnh).",
        "Theo dõi thẩm định hình thức, công bố đơn và thẩm định nội dung để nhận Văn bằng bảo hộ."
      ]
    },
    {
      "stepTitle": "Thương mại hóa và bảo vệ quyền SHTT sau cấp bằng",
      "actions": [
        "Tập huấn cho các hộ dân/HTX quy trình gắn tem nhãn đúng chuẩn và tổ chức truyền thông câu chuyện đặc sản.",
        "Phối hợp Quản lý thị trường xử lý các trường hợp trà trộn nông sản vùng khác gắn mác đặc sản địa phương."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc sử dụng tên địa danh: Bất kỳ nhãn hiệu nào chứa tên địa danh Việt Nam đều phải có văn bản cho phép của UBND cấp tỉnh/thành phố trực thuộc Trung ương.",
    "Thời hạn bảo hộ: Chỉ dẫn địa lý được bảo hộ vô thời hạn kể từ ngày cấp; Nhãn hiệu tập thể và Nhãn hiệu chứng nhận có hiệu lực 10 năm và được gia hạn nhiều lần liên tiếp.",
    "Tách bạch quyền quản lý và quyền sử dụng: Tổ chức quản lý Chỉ dẫn địa lý/Nhãn hiệu chứng nhận không trực tiếp sản xuất kinh doanh sản phẩm mang nhãn hiệu đó để đảm bảo tính khách quan."
  ],
  "pitfalls": [
    "Nhầm lẫn giữa Nhãn hiệu thông thường với Chỉ dẫn địa lý dẫn đến tự nộp đơn chứa tên địa danh mà không có phép của UBND tỉnh, bị Cục SHTT từ chối ngay.",
    "Đăng ký xong Văn bằng bảo hộ rồi cất tủ, không cấp tem nhãn quản lý cho nông dân và không kiểm soát chất lượng khiến đặc sản bị làm giả tràn lan.",
    "Khoanh vùng bản đồ địa lý quá rộng (vượt ra ngoài vùng thổ nhưỡng đặc trưng) làm giảm uy tín và chất lượng đồng đều của đặc sản."
  ],
  "checklist": [
    "Bảng so sánh lựa chọn giữa Chỉ dẫn địa lý, Nhãn hiệu chứng nhận và Nhãn hiệu tập thể",
    "Đề cương Bản mô tả tính chất đặc thù và Hồ sơ xin phép sử dụng tên địa danh",
    "Dự thảo Quy chế quản lý, kiểm soát chất lượng và cấp phát tem nhãn đặc sản",
    "Checklist hồ sơ đăng ký bảo hộ tại Cục Sở hữu trí tuệ theo Thông tư 23/2023/TT-BKHCN"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
