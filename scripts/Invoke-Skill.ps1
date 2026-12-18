<#
.SYNOPSIS
PowerShell runner for standalone skill repository agr-geographical-indication-brand.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/agr-geographical-indication-brand'
)

$ErrorActionPreference = 'Stop'
$SkillId = '387'
$SkillSlug = 'agr-geographical-indication-brand'
$RepoUrl = 'https://github.com/vbc-official/agr-geographical-indication-brand.git'

$RequiredInputs = @(
    @{ Field = 'Thông tin đặc sản & danh tiếng'; Detail = 'Tên sản phẩm gắn với địa danh, lịch sử hình thành, đặc tính chất lượng khác biệt do điều kiện tự nhiên/con người tạo nên.' },
    @{ Field = 'Phạm vi khu vực địa lý'; Detail = 'Bản đồ hành chính các xã/huyện sản xuất đặc sản, điều kiện thổ nhưỡng, khí hậu đặc trưng.' },
    @{ Field = 'Tổ chức đứng đơn dự kiến'; Detail = 'UBND tỉnh/huyện (đối với GI/Nhãn hiệu chứng nhận) hoặc Hội/Hiệp hội/HTX nông dân (đối với Nhãn hiệu tập thể).' },
    @{ Field = 'Hệ thống kiểm soát chất lượng'; Detail = 'Tiêu chuẩn kỹ thuật đặc trưng của sản phẩm và cơ chế kiểm tra, cấp tem nhãn cho các hộ sản xuất.' }
)
$Checklist = @(
    'Bảng so sánh lựa chọn giữa Chỉ dẫn địa lý, Nhãn hiệu chứng nhận và Nhãn hiệu tập thể',
    'Đề cương Bản mô tả tính chất đặc thù và Hồ sơ xin phép sử dụng tên địa danh',
    'Dự thảo Quy chế quản lý, kiểm soát chất lượng và cấp phát tem nhãn đặc sản',
    'Checklist hồ sơ đăng ký bảo hộ tại Cục Sở hữu trí tuệ theo Thông tư 23/2023/TT-BKHCN'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Xây dựng thương hiệu đặc sản địa phương và Chỉ dẫn địa lý'
            Category = 'Nông nghiệp, OCOP, HTX & ESG Xanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
