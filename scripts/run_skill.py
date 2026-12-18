#!/usr/bin/env python3
"""Python runner and input validator for agr-geographical-indication-brand."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
