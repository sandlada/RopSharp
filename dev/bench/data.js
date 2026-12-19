window.BENCHMARK_DATA = {
  "lastUpdate": 1797672733666,
  "repoUrl": "https://github.com/sandlada/RopSharp",
  "entries": {
    "RopSharp": [
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f9885f73222ffa664890e2438ac3b6a19712634c",
          "message": "perf(bench): extend coverage, add nightly trend and AOT size gate\n\nAdd parsing, async, collection and equality benchmark classes plus the Sequence failure paths. Use OperationsPerInvoke for sub-nanosecond methods so no benchmark reports ZeroMeasurement. Fix the Parse_Int_Success harness input, which overflowed Int32 and silently measured the failure path.\n\nAdd the nightly benchmarks.yml workflow that merges the per-class reports and stores the time trend in gh-pages (alerts only, never blocking), and an AOT size gate in ci.yml against perf/aot-size.baseline.json. Rewrite docs/benchmarks.md around the pinned configuration and regenerate its tables with tools/Update-BenchmarkTables.ps1.",
          "timestamp": "2026-10-29T05:28:45Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f9885f73222ffa664890e2438ac3b6a19712634c"
        },
        "date": 1793260138605,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 58.27967619895935,
            "unit": "ns",
            "range": "± 0.7234728297750751"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 53.0508074760437,
            "unit": "ns",
            "range": "± 1.241476904795686"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 54.27845553557078,
            "unit": "ns",
            "range": "± 1.4744844025675454"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 125.36717947324117,
            "unit": "ns",
            "range": "± 0.80411564609409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 61.28165580828985,
            "unit": "ns",
            "range": "± 1.7280798457004838"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 51.59373929103216,
            "unit": "ns",
            "range": "± 0.6400294740014578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.91965721050898,
            "unit": "ns",
            "range": "± 0.22531388294246849"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 77.77918457984924,
            "unit": "ns",
            "range": "± 0.5515561383993367"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.312308261791866,
            "unit": "ns",
            "range": "± 0.360471316185843"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 91.57313545544942,
            "unit": "ns",
            "range": "± 1.0571779843897395"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.82593187689781,
            "unit": "ns",
            "range": "± 1.040171477680226"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 401.39938084284466,
            "unit": "ns",
            "range": "± 6.293852652308206"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 700.3279425303141,
            "unit": "ns",
            "range": "± 19.093569565485634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 16.510163346926372,
            "unit": "ns",
            "range": "± 0.42183344753501373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 616.495540936788,
            "unit": "ns",
            "range": "± 8.907706499933894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 546.740603129069,
            "unit": "ns",
            "range": "± 9.61216499384139"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5325.526184082031,
            "unit": "ns",
            "range": "± 69.42891581134288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 14367.085255940756,
            "unit": "ns",
            "range": "± 266.6702001612969"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 16.49613011876742,
            "unit": "ns",
            "range": "± 0.2305299801250266"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7919.526596069336,
            "unit": "ns",
            "range": "± 116.78308901658238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7321.684336344401,
            "unit": "ns",
            "range": "± 32.04785529836382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.7366999536752701,
            "unit": "ns",
            "range": "± 0.0039379873632486555"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6072080520292124,
            "unit": "ns",
            "range": "± 0.001718059885020069"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.226084217429161,
            "unit": "ns",
            "range": "± 0.005430845926189139"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.359582106272379,
            "unit": "ns",
            "range": "± 0.16358695044031368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.2535288016001382,
            "unit": "ns",
            "range": "± 0.002446182061653941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 0.9431574834187826,
            "unit": "ns",
            "range": "± 0.0031599312393707428"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.058384668986003,
            "unit": "ns",
            "range": "± 0.0014895581915434892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9420823907852173,
            "unit": "ns",
            "range": "± 0.0016709056308532953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6297277205785116,
            "unit": "ns",
            "range": "± 0.0017400752744705828"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8041804161071777,
            "unit": "ns",
            "range": "± 0.007090768028416364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 0.9412762463887533,
            "unit": "ns",
            "range": "± 0.0009356112248331461"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.0569094429016115,
            "unit": "ns",
            "range": "± 0.0012215405230072952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 48.58551688989004,
            "unit": "ns",
            "range": "± 0.2704397607840822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6302671960194905,
            "unit": "ns",
            "range": "± 0.0021160464966946692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 37.91380981604258,
            "unit": "ns",
            "range": "± 0.15086019798026157"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9410025075276692,
            "unit": "ns",
            "range": "± 0.00013202808070045054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9417595869700115,
            "unit": "ns",
            "range": "± 0.0007187368668552006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9994494158426921,
            "unit": "ns",
            "range": "± 0.0037958417715715023"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9437647616068521,
            "unit": "ns",
            "range": "± 0.002123847695486241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9427815847396851,
            "unit": "ns",
            "range": "± 0.0004574847794113985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.143391927083334,
            "unit": "ns",
            "range": "± 0.13127494087004238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 189.83067433039346,
            "unit": "ns",
            "range": "± 1.620785533627807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1013.1124210357666,
            "unit": "ns",
            "range": "± 13.75557521660177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.831653227408726,
            "unit": "ns",
            "range": "± 0.04210346969898473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.816302383939425,
            "unit": "ns",
            "range": "± 0.014668822834733272"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.281553342938423,
            "unit": "ns",
            "range": "± 0.00945393660302672"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 33.38224641482035,
            "unit": "ns",
            "range": "± 0.014190520876386229"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 203.08764489491782,
            "unit": "ns",
            "range": "± 0.09993134513305421"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.937552637110154,
            "unit": "ns",
            "range": "± 0.0023321667310570566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.110986818869909,
            "unit": "ns",
            "range": "± 0.004556095919973959"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0352119045952957,
            "unit": "ns",
            "range": "± 0.002358233932156506"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.214269558588663,
            "unit": "ns",
            "range": "± 0.27415068391064473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.523274784286817,
            "unit": "ns",
            "range": "± 0.00790070582356073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.4295164669553437,
            "unit": "ns",
            "range": "± 0.0052093133734931645"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.982579479614895,
            "unit": "ns",
            "range": "± 0.2839015922707538"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9591712901989617,
            "unit": "ns",
            "range": "± 0.014752463983578134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.15164299805959,
            "unit": "ns",
            "range": "± 1.0449994427503062"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 603.5973545710245,
            "unit": "ns",
            "range": "± 4.117885860444657"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 74.72644231716792,
            "unit": "ns",
            "range": "± 1.2795817459429275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4894.715461730957,
            "unit": "ns",
            "range": "± 80.77771804016501"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 489.6479667027791,
            "unit": "ns",
            "range": "± 14.957041643853922"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 46141.35282389323,
            "unit": "ns",
            "range": "± 502.24808013010426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.461321542660396,
            "unit": "ns",
            "range": "± 1.0382564120024345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 80.83189725875854,
            "unit": "ns",
            "range": "± 0.10418397914864146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 43.6492872039477,
            "unit": "ns",
            "range": "± 0.24777483616230755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 172.67656819025675,
            "unit": "ns",
            "range": "± 2.36042313214965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 89.09914290904999,
            "unit": "ns",
            "range": "± 0.44053980315794455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 110.56957246859868,
            "unit": "ns",
            "range": "± 1.77346032977651"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 336.8983138402303,
            "unit": "ns",
            "range": "± 6.737705514211673"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 727.2857084274292,
            "unit": "ns",
            "range": "± 12.417920433469467"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 322.63165950775146,
            "unit": "ns",
            "range": "± 8.512391232656725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1466.5539925893147,
            "unit": "ns",
            "range": "± 15.102490694571717"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 874.0320418675741,
            "unit": "ns",
            "range": "± 1.6813215166208355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1008.3147417704264,
            "unit": "ns",
            "range": "± 36.647349113074426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5166.162246704102,
            "unit": "ns",
            "range": "± 32.88337887132522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8536.481562296549,
            "unit": "ns",
            "range": "± 107.52645642565126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3774.203222910563,
            "unit": "ns",
            "range": "± 70.54262009931617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19380.706685384113,
            "unit": "ns",
            "range": "± 244.72602138637248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 13160.452026367188,
            "unit": "ns",
            "range": "± 109.52928905332045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7776.116737365723,
            "unit": "ns",
            "range": "± 152.2580835172194"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f9885f73222ffa664890e2438ac3b6a19712634c",
          "message": "perf(bench): extend coverage, add nightly trend and AOT size gate\n\nAdd parsing, async, collection and equality benchmark classes plus the Sequence failure paths. Use OperationsPerInvoke for sub-nanosecond methods so no benchmark reports ZeroMeasurement. Fix the Parse_Int_Success harness input, which overflowed Int32 and silently measured the failure path.\n\nAdd the nightly benchmarks.yml workflow that merges the per-class reports and stores the time trend in gh-pages (alerts only, never blocking), and an AOT size gate in ci.yml against perf/aot-size.baseline.json. Rewrite docs/benchmarks.md around the pinned configuration and regenerate its tables with tools/Update-BenchmarkTables.ps1.",
          "timestamp": "2026-10-29T05:28:45Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f9885f73222ffa664890e2438ac3b6a19712634c"
        },
        "date": 1793355590736,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 23.838274319966633,
            "unit": "ns",
            "range": "± 0.691112555996735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 24.813932478427887,
            "unit": "ns",
            "range": "± 1.1511931616437194"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 28.533541053533554,
            "unit": "ns",
            "range": "± 0.3820853194745567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 62.70643877983093,
            "unit": "ns",
            "range": "± 0.27966836893330216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 34.42005052169164,
            "unit": "ns",
            "range": "± 2.7245311665801584"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 19.51591321825981,
            "unit": "ns",
            "range": "± 0.21731531676554228"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 19.616225729386013,
            "unit": "ns",
            "range": "± 1.485563050845277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 36.574148972829185,
            "unit": "ns",
            "range": "± 0.6647630098729291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 9.572161614894867,
            "unit": "ns",
            "range": "± 0.09901156098201266"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 47.962208499511085,
            "unit": "ns",
            "range": "± 0.7906551237234002"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 25.841817716757458,
            "unit": "ns",
            "range": "± 0.24452640753383822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 201.9359554449717,
            "unit": "ns",
            "range": "± 3.2891212181260845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 265.4721001784007,
            "unit": "ns",
            "range": "± 0.9008876465531488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 9.267369662721952,
            "unit": "ns",
            "range": "± 0.11706740390250235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 310.7036666870117,
            "unit": "ns",
            "range": "± 5.433432656561349"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 254.73243776957193,
            "unit": "ns",
            "range": "± 4.5461951946776455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 3879.7944564819336,
            "unit": "ns",
            "range": "± 8.033355155710796"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 3149.383014678955,
            "unit": "ns",
            "range": "± 21.993978099094058"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 8.80470615128676,
            "unit": "ns",
            "range": "± 0.14922179501932875"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 4053.140080769857,
            "unit": "ns",
            "range": "± 334.65703245350903"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4246.991714477539,
            "unit": "ns",
            "range": "± 132.2777332258105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.027637335161368053,
            "unit": "ns",
            "range": "± 0.0035210982568261405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.0507250955949227,
            "unit": "ns",
            "range": "± 0.08785844278919437"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.0005351311216751734,
            "unit": "ns",
            "range": "± 0.0009268742914527233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.42562449537217617,
            "unit": "ns",
            "range": "± 0.060948088020791345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 5.84842470784982,
            "unit": "ns",
            "range": "± 0.20695162068234677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 0.5597290140787761,
            "unit": "ns",
            "range": "± 0.0017965336207198031"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 0.35387416823705037,
            "unit": "ns",
            "range": "± 0.002283713752476745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.0415527483622233,
            "unit": "ns",
            "range": "± 0.004030630156932334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5299441248575846,
            "unit": "ns",
            "range": "± 0.007759204035445724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.3650480297406515,
            "unit": "ns",
            "range": "± 0.0031212175087645066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.044421496073405,
            "unit": "ns",
            "range": "± 0.0156790575261382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 0.542078119913737,
            "unit": "ns",
            "range": "± 0.0032443177079792477"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.0215572268168132,
            "unit": "ns",
            "range": "± 0.004109976891605797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 22.377190341552097,
            "unit": "ns",
            "range": "± 0.12497134920449339"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.33482377529144286,
            "unit": "ns",
            "range": "± 0.0015353960673374317"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 16.819609105587006,
            "unit": "ns",
            "range": "± 0.0322023117795479"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5005129512151082,
            "unit": "ns",
            "range": "± 0.002628413201446097"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5261550258000692,
            "unit": "ns",
            "range": "± 0.01173811964853509"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.4658469886779785,
            "unit": "ns",
            "range": "± 0.014456545755194587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.5672602965037028,
            "unit": "ns",
            "range": "± 0.0015792627381704283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6160107227961222,
            "unit": "ns",
            "range": "± 0.0020211641417398228"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.336261769135794,
            "unit": "ns",
            "range": "± 0.03429982085681021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 94.27615598837535,
            "unit": "ns",
            "range": "± 1.029423721152549"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 554.7761452992758,
            "unit": "ns",
            "range": "± 14.044111229177968"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 14.779286503791809,
            "unit": "ns",
            "range": "± 0.4307199287844548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.096938828627269,
            "unit": "ns",
            "range": "± 0.010345090709167509"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 4.99745795627435,
            "unit": "ns",
            "range": "± 0.015064495707082933"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 18.71384225289027,
            "unit": "ns",
            "range": "± 0.046148716377805106"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 82.13401937484741,
            "unit": "ns",
            "range": "± 3.3198119617125528"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.7989594961206118,
            "unit": "ns",
            "range": "± 0.004074614110675294"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.9049414694309235,
            "unit": "ns",
            "range": "± 0.07991465435639741"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.11974335896472137,
            "unit": "ns",
            "range": "± 0.003002026736847731"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 7.667987450957298,
            "unit": "ns",
            "range": "± 0.13889519163722674"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.0180452056229115,
            "unit": "ns",
            "range": "± 0.007116840607677165"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 0.941432865957419,
            "unit": "ns",
            "range": "± 0.006049055320304485"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 12.494578739007315,
            "unit": "ns",
            "range": "± 0.1817315000272377"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 0.9057952016592026,
            "unit": "ns",
            "range": "± 0.0063751111460304795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 14.789269477128983,
            "unit": "ns",
            "range": "± 0.20312918020985615"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 306.77909024556476,
            "unit": "ns",
            "range": "± 0.7801926485144645"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 34.26285254955292,
            "unit": "ns",
            "range": "± 0.9590426851126401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2373.6722679138184,
            "unit": "ns",
            "range": "± 170.4999204592831"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 256.26896715164185,
            "unit": "ns",
            "range": "± 2.3283524833412126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 21800.77569580078,
            "unit": "ns",
            "range": "± 108.1568527720848"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 16.45536059141159,
            "unit": "ns",
            "range": "± 0.15126428612506113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 39.554546217123665,
            "unit": "ns",
            "range": "± 0.05519150170332746"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 22.279665450255077,
            "unit": "ns",
            "range": "± 0.14812385222547844"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 99.53216143449147,
            "unit": "ns",
            "range": "± 4.071472734915566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 38.27235628167788,
            "unit": "ns",
            "range": "± 0.8350752049554397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 48.39978482325872,
            "unit": "ns",
            "range": "± 0.6150212217080235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 183.60891230901083,
            "unit": "ns",
            "range": "± 10.939845141598775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 301.00017261505127,
            "unit": "ns",
            "range": "± 1.9945414060810733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 161.01815740267435,
            "unit": "ns",
            "range": "± 2.4709478683288943"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 905.2725836435953,
            "unit": "ns",
            "range": "± 34.79617580387169"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 276.29268248875934,
            "unit": "ns",
            "range": "± 3.0503754619499985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 289.26831754048663,
            "unit": "ns",
            "range": "± 2.5854538157641818"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 2762.3221956888833,
            "unit": "ns",
            "range": "± 26.096118301692705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 3502.4082056681314,
            "unit": "ns",
            "range": "± 32.46224365455723"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 1868.9495029449463,
            "unit": "ns",
            "range": "± 15.717386714233387"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 11074.528345743814,
            "unit": "ns",
            "range": "± 241.436428424409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3561.111764272054,
            "unit": "ns",
            "range": "± 49.03676679201426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 3556.7369397481284,
            "unit": "ns",
            "range": "± 6.572389068764662"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "74d09ffc531d06f4fc3e811d0692523149dbeb21",
          "message": "docs: tell one story across the documentation\n\nThe README, the Traditional Chinese guide and the XML documentation of the\nlibrary now all draw from the same order-fulfillment domain, so a reader who\nmoves between them watches one program grow instead of three unrelated ones.\n\nAdds the domain table to both guides and rewrites the examples around\nCustomer / Address / Order / OrderLine / Payment / Shipment.",
          "timestamp": "2026-10-30T15:13:02Z",
          "url": "https://github.com/sandlada/RopSharp/commit/74d09ffc531d06f4fc3e811d0692523149dbeb21"
        },
        "date": 1793440584031,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 57.411526481310524,
            "unit": "ns",
            "range": "± 0.17592612290237608"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 57.14544655879339,
            "unit": "ns",
            "range": "± 0.058986556446198664"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 59.380648831526436,
            "unit": "ns",
            "range": "± 0.26193166222058345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 133.00798296928406,
            "unit": "ns",
            "range": "± 1.0392964454936149"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 68.36099716027577,
            "unit": "ns",
            "range": "± 0.6329706557110234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 55.218913008769356,
            "unit": "ns",
            "range": "± 0.4314329689846359"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 40.86295348405838,
            "unit": "ns",
            "range": "± 0.09049848578630604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 79.07918693621953,
            "unit": "ns",
            "range": "± 0.17984187625249784"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 18.390819936990738,
            "unit": "ns",
            "range": "± 0.21601420051867967"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 98.29245946804683,
            "unit": "ns",
            "range": "± 0.3084579631252445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 53.57121741771698,
            "unit": "ns",
            "range": "± 0.21941859558380591"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 423.5891275405884,
            "unit": "ns",
            "range": "± 0.8832927723231012"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 734.5847590764364,
            "unit": "ns",
            "range": "± 10.432867151271825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 17.523382822672527,
            "unit": "ns",
            "range": "± 0.2510481751461659"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 667.991584777832,
            "unit": "ns",
            "range": "± 12.61853926668016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 564.65895652771,
            "unit": "ns",
            "range": "± 1.0588254039714022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 12564.612594604492,
            "unit": "ns",
            "range": "± 81.581158291112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 15076.8935546875,
            "unit": "ns",
            "range": "± 16.088102818907483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 17.989159514506657,
            "unit": "ns",
            "range": "± 0.018400656408999013"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 8482.169357299805,
            "unit": "ns",
            "range": "± 96.104672269931"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 8442.175354003906,
            "unit": "ns",
            "range": "± 44.61686462250877"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.7166044476131598,
            "unit": "ns",
            "range": "± 0.002085764924897923"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6156288608908653,
            "unit": "ns",
            "range": "± 0.0033640925926072397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.0022339516629775367,
            "unit": "ns",
            "range": "± 0.003869317781930078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2275805957615376,
            "unit": "ns",
            "range": "± 0.004400398870284232"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.989756519595781,
            "unit": "ns",
            "range": "± 0.2926224122776546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.2518688735961916,
            "unit": "ns",
            "range": "± 0.0017832965201723312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 0.9411438032786051,
            "unit": "ns",
            "range": "± 0.0019375125663551342"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.05914758682251,
            "unit": "ns",
            "range": "± 0.0030944528165860736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9428798850377401,
            "unit": "ns",
            "range": "± 0.0021147227911266337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6291898247400919,
            "unit": "ns",
            "range": "± 0.00014457840000500248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.800738260269165,
            "unit": "ns",
            "range": "± 0.00006615674152251244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 0.9420476090113321,
            "unit": "ns",
            "range": "± 0.001490504740442218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.0595475959777834,
            "unit": "ns",
            "range": "± 0.0005680494815879271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 51.307113468647,
            "unit": "ns",
            "range": "± 0.281317618138079"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.629125465075175,
            "unit": "ns",
            "range": "± 0.0005714676213898859"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.80715799331665,
            "unit": "ns",
            "range": "± 0.2687596436221811"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9417211249669393,
            "unit": "ns",
            "range": "± 0.00047546148945387076"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9425617688496907,
            "unit": "ns",
            "range": "± 0.001146266008016907"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9444644533793132,
            "unit": "ns",
            "range": "± 0.0015868346703631479"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9437002607981365,
            "unit": "ns",
            "range": "± 0.0024683312482628988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9411774400075276,
            "unit": "ns",
            "range": "± 0.0007529340998840511"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.243328183889389,
            "unit": "ns",
            "range": "± 0.07989681876655748"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 192.35455703735352,
            "unit": "ns",
            "range": "± 3.2802070002913637"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 931.6897207895914,
            "unit": "ns",
            "range": "± 27.24480052493848"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.76061902443568,
            "unit": "ns",
            "range": "± 0.005399596994464976"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.8293148179849,
            "unit": "ns",
            "range": "± 0.015913038039744514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.28889008363088,
            "unit": "ns",
            "range": "± 0.005791372780516204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 34.90771643320719,
            "unit": "ns",
            "range": "± 0.43810630696244396"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 197.9949063460032,
            "unit": "ns",
            "range": "± 0.05381537427134641"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9924321733415127,
            "unit": "ns",
            "range": "± 0.008494403904500888"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1061266288161278,
            "unit": "ns",
            "range": "± 0.0015902111421463698"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0363529734313488,
            "unit": "ns",
            "range": "± 0.004485379769210845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.54420980811119,
            "unit": "ns",
            "range": "± 0.21058371478231935"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.548730418086052,
            "unit": "ns",
            "range": "± 0.004162436738920127"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.429770683248838,
            "unit": "ns",
            "range": "± 0.000792752965916336"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 25.56095637877782,
            "unit": "ns",
            "range": "± 0.018046178840364593"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.961929346124331,
            "unit": "ns",
            "range": "± 0.01823727609075156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 31.02854307492574,
            "unit": "ns",
            "range": "± 0.19852904541834362"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 613.2732566197714,
            "unit": "ns",
            "range": "± 1.7754572878145982"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 74.40758176644643,
            "unit": "ns",
            "range": "± 1.5624511700195645"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4796.174168904622,
            "unit": "ns",
            "range": "± 12.184806858257529"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 505.3783178329468,
            "unit": "ns",
            "range": "± 11.792374789720698"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 46408.36796061198,
            "unit": "ns",
            "range": "± 156.3652045750582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.194257020950317,
            "unit": "ns",
            "range": "± 0.22249011660160004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 77.98930943012238,
            "unit": "ns",
            "range": "± 0.3445007132905662"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 44.38925984501839,
            "unit": "ns",
            "range": "± 0.13870129063965236"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 170.46828134854636,
            "unit": "ns",
            "range": "± 1.2103873673079606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 92.89566274483998,
            "unit": "ns",
            "range": "± 0.21518271543991965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 109.56425034999847,
            "unit": "ns",
            "range": "± 1.6562601909759715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 339.64717022577923,
            "unit": "ns",
            "range": "± 2.521870267855781"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 663.9977321624756,
            "unit": "ns",
            "range": "± 4.762068408347291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 314.4472001393636,
            "unit": "ns",
            "range": "± 1.5246289383329013"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1454.0134741465251,
            "unit": "ns",
            "range": "± 15.320370499478932"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 869.7316939036051,
            "unit": "ns",
            "range": "± 4.376868313870743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 976.1665331522623,
            "unit": "ns",
            "range": "± 22.41530549380322"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5199.265920003255,
            "unit": "ns",
            "range": "± 46.6941214577506"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8506.872767130533,
            "unit": "ns",
            "range": "± 94.26171328362373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3793.4585240681968,
            "unit": "ns",
            "range": "± 61.12679972945179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19771.892832438152,
            "unit": "ns",
            "range": "± 123.6181896900483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 13098.832041422525,
            "unit": "ns",
            "range": "± 48.382605658125776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8081.027608235677,
            "unit": "ns",
            "range": "± 90.08013025498202"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ea8c798cca9409405a338c0398215d9866539fc2",
          "message": "ci: use absolute test project path for .NET 11 RC1 dotnet test bug",
          "timestamp": "2026-10-31T13:37:14Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ea8c798cca9409405a338c0398215d9866539fc2"
        },
        "date": 1793529989307,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 53.39532574017843,
            "unit": "ns",
            "range": "± 0.8636063212484917"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 53.4691558877627,
            "unit": "ns",
            "range": "± 0.6000003754399502"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 54.65043660004934,
            "unit": "ns",
            "range": "± 0.6940850291606385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 120.62811636924744,
            "unit": "ns",
            "range": "± 0.6555082556183763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 65.25364402929942,
            "unit": "ns",
            "range": "± 0.43223584336689486"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 56.02248881260554,
            "unit": "ns",
            "range": "± 0.4855658976856968"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.1065908074379,
            "unit": "ns",
            "range": "± 0.4408143030631143"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 70.5884860754013,
            "unit": "ns",
            "range": "± 0.567775738271055"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.765376965204874,
            "unit": "ns",
            "range": "± 0.17998792075671136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 89.00693047046661,
            "unit": "ns",
            "range": "± 2.472699595633912"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 49.48313906788826,
            "unit": "ns",
            "range": "± 0.9617955087664107"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 388.2526698112488,
            "unit": "ns",
            "range": "± 1.19541795973402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 689.116099357605,
            "unit": "ns",
            "range": "± 5.144403437595128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.908711155255636,
            "unit": "ns",
            "range": "± 0.06372405778407916"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 595.0168463389078,
            "unit": "ns",
            "range": "± 6.775887601248373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 533.3913358052572,
            "unit": "ns",
            "range": "± 20.42683693000204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5360.542182922363,
            "unit": "ns",
            "range": "± 27.319430546872656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13875.726058959961,
            "unit": "ns",
            "range": "± 72.17462272616557"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.993783404429754,
            "unit": "ns",
            "range": "± 0.16485502262937296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7563.724067687988,
            "unit": "ns",
            "range": "± 33.436905134402814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7127.046708424886,
            "unit": "ns",
            "range": "± 24.945433301456955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 1.074472786237796,
            "unit": "ns",
            "range": "± 0.010093270255311176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6223613359034061,
            "unit": "ns",
            "range": "± 0.0021980672907169862"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2209569637974103,
            "unit": "ns",
            "range": "± 0.0018709570048651221"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.741802260279655,
            "unit": "ns",
            "range": "± 0.03565290272787156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 0.9413104467391967,
            "unit": "ns",
            "range": "± 0.000485029708478441"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 0.9423578271865845,
            "unit": "ns",
            "range": "± 0.003053451022596899"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.058821898142497,
            "unit": "ns",
            "range": "± 0.0002707635439737491"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9487660442988078,
            "unit": "ns",
            "range": "± 0.012909944405662326"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6366363910039267,
            "unit": "ns",
            "range": "± 0.013754671562434383"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8009896545410156,
            "unit": "ns",
            "range": "± 0.0017403975838417307"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.254148235321045,
            "unit": "ns",
            "range": "± 0.0006254860509341735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.0576117553710938,
            "unit": "ns",
            "range": "± 0.001482566619889469"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 49.52294021844864,
            "unit": "ns",
            "range": "± 0.6770510097187461"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6304496218363445,
            "unit": "ns",
            "range": "± 0.0008541740185464495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.33631400267283,
            "unit": "ns",
            "range": "± 0.12033786843064666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9418200836181642,
            "unit": "ns",
            "range": "± 0.00030299260839911914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9407941427230835,
            "unit": "ns",
            "range": "± 0.00045905017409376796"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 1.008095932006836,
            "unit": "ns",
            "range": "± 0.005954410910405449"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9441591812769573,
            "unit": "ns",
            "range": "± 0.0014058904905239974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9435990416208903,
            "unit": "ns",
            "range": "± 0.00246623679700482"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.272509654362997,
            "unit": "ns",
            "range": "± 0.014663740557870134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 194.5835858186086,
            "unit": "ns",
            "range": "± 0.9146572505235008"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 867.3200629552206,
            "unit": "ns",
            "range": "± 4.346086356690601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.775067667166393,
            "unit": "ns",
            "range": "± 0.007998076804789256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 13.008835226297379,
            "unit": "ns",
            "range": "± 0.2947872721654057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.315903559327126,
            "unit": "ns",
            "range": "± 0.044780095127917655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 36.41017452875773,
            "unit": "ns",
            "range": "± 0.08527475855239353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.2266949812571,
            "unit": "ns",
            "range": "± 0.2179628711084587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9044220969080925,
            "unit": "ns",
            "range": "± 0.0046531412676269965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1081134378910065,
            "unit": "ns",
            "range": "± 0.001756165949267814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0369351717333,
            "unit": "ns",
            "range": "± 0.00455034336321433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 11.86695040265719,
            "unit": "ns",
            "range": "± 0.16851166648653076"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.61582009245952,
            "unit": "ns",
            "range": "± 0.09306759752986453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.450846624871095,
            "unit": "ns",
            "range": "± 0.02026269815883709"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.280318548281986,
            "unit": "ns",
            "range": "± 0.304576898252409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9501007546981177,
            "unit": "ns",
            "range": "± 0.018428813962821505"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 28.062017659346264,
            "unit": "ns",
            "range": "± 0.08471973635661803"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 589.7030541102091,
            "unit": "ns",
            "range": "± 2.7200035714690562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 73.75759987036388,
            "unit": "ns",
            "range": "± 0.718968503622391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4829.7366282145185,
            "unit": "ns",
            "range": "± 2.470892026270004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 481.04445870717365,
            "unit": "ns",
            "range": "± 18.762704843089892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 46810.45371500651,
            "unit": "ns",
            "range": "± 880.8150956934455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 39.494283537069954,
            "unit": "ns",
            "range": "± 0.8223675882223721"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 78.77284723520279,
            "unit": "ns",
            "range": "± 1.7223066239321339"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 43.03443465630213,
            "unit": "ns",
            "range": "± 0.16209119242689313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 163.04675229390463,
            "unit": "ns",
            "range": "± 1.3921139156417774"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 104.11578464508057,
            "unit": "ns",
            "range": "± 1.931612859212035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 110.11068079868953,
            "unit": "ns",
            "range": "± 5.2858658205870235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 324.0589640935262,
            "unit": "ns",
            "range": "± 1.9068283882603478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 634.2144638697306,
            "unit": "ns",
            "range": "± 4.975032225833461"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 303.71677017211914,
            "unit": "ns",
            "range": "± 0.7226642613574066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1395.4817212422688,
            "unit": "ns",
            "range": "± 3.868117530927861"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 832.734117825826,
            "unit": "ns",
            "range": "± 2.153973216656869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 891.812923113505,
            "unit": "ns",
            "range": "± 20.566237306201273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5040.732213338216,
            "unit": "ns",
            "range": "± 21.438143206469444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 7125.200838724772,
            "unit": "ns",
            "range": "± 66.32164607023772"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3674.730037689209,
            "unit": "ns",
            "range": "± 27.7614196051795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18663.439717610676,
            "unit": "ns",
            "range": "± 206.83789814303736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12422.43951924642,
            "unit": "ns",
            "range": "± 72.4336018612141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7623.4619216918945,
            "unit": "ns",
            "range": "± 30.210009965414436"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ea8c798cca9409405a338c0398215d9866539fc2",
          "message": "ci: use absolute test project path for .NET 11 RC1 dotnet test bug",
          "timestamp": "2026-10-31T13:37:14Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ea8c798cca9409405a338c0398215d9866539fc2"
        },
        "date": 1793619085353,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 51.003199607133865,
            "unit": "ns",
            "range": "± 0.28481380802404044"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 50.820536375045776,
            "unit": "ns",
            "range": "± 0.23169653251663974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 51.22982563575109,
            "unit": "ns",
            "range": "± 0.31170274903439066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 120.09133807818095,
            "unit": "ns",
            "range": "± 1.1338950652398792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 60.132893900076546,
            "unit": "ns",
            "range": "± 0.05277472487986043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 53.64909758170446,
            "unit": "ns",
            "range": "± 0.11646115130651616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.874091486136116,
            "unit": "ns",
            "range": "± 0.06278562244830907"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 86.47111252943675,
            "unit": "ns",
            "range": "± 0.2073929358077643"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.560778051614761,
            "unit": "ns",
            "range": "± 0.013166611400341052"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 91.36470333735149,
            "unit": "ns",
            "range": "± 0.35074255241639457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 48.420973151922226,
            "unit": "ns",
            "range": "± 0.12977325366714845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 381.92256784439087,
            "unit": "ns",
            "range": "± 1.0083161023065035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 675.951943397522,
            "unit": "ns",
            "range": "± 5.919181588859942"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.297484755516052,
            "unit": "ns",
            "range": "± 0.03214478538027449"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 586.0542624791464,
            "unit": "ns",
            "range": "± 1.2963761832159182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 520.7141660054525,
            "unit": "ns",
            "range": "± 4.513821625099528"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5312.396344502767,
            "unit": "ns",
            "range": "± 13.466438793071646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13886.28982035319,
            "unit": "ns",
            "range": "± 156.74277168860203"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 16.087874521811802,
            "unit": "ns",
            "range": "± 0.17212106332384997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7550.159619649251,
            "unit": "ns",
            "range": "± 56.47183512987158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7017.8683522542315,
            "unit": "ns",
            "range": "± 3.117679632840333"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.7444656267762184,
            "unit": "ns",
            "range": "± 0.0067721171037705905"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.5913888290524483,
            "unit": "ns",
            "range": "± 0.011438564810024896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.22214964342614,
            "unit": "ns",
            "range": "± 0.002140475239755478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.473930378754934,
            "unit": "ns",
            "range": "± 0.04226363319733222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 0.9463590459823609,
            "unit": "ns",
            "range": "± 0.00925808313947071"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 0.9420515209833781,
            "unit": "ns",
            "range": "± 0.0021617962457473484"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.126968746185303,
            "unit": "ns",
            "range": "± 0.05074395146405564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9415242757797241,
            "unit": "ns",
            "range": "± 0.0025029440848645806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6290657154719035,
            "unit": "ns",
            "range": "± 0.0005325662529541153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8028180669148763,
            "unit": "ns",
            "range": "± 0.003059505165459038"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.251061679204305,
            "unit": "ns",
            "range": "± 0.00023819916298497266"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.0604800809224444,
            "unit": "ns",
            "range": "± 0.006778044385139473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 47.75844669342041,
            "unit": "ns",
            "range": "± 0.3977999316455575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.628793054262797,
            "unit": "ns",
            "range": "± 0.00017796172773572666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 37.29714252551397,
            "unit": "ns",
            "range": "± 0.2218290438855713"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9407647596995036,
            "unit": "ns",
            "range": "± 0.00038118821330233914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9435698877970378,
            "unit": "ns",
            "range": "± 0.0014254867297913726"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9527519257863363,
            "unit": "ns",
            "range": "± 0.0017964546763450618"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9426726977030436,
            "unit": "ns",
            "range": "± 0.00017965210166290602"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9410468537012736,
            "unit": "ns",
            "range": "± 0.00022187008385250755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.181321233510971,
            "unit": "ns",
            "range": "± 0.020516963249052403"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 182.65744638442993,
            "unit": "ns",
            "range": "± 0.2202071595858343"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 981.3711738586426,
            "unit": "ns",
            "range": "± 1.178714870682404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.78724017739296,
            "unit": "ns",
            "range": "± 0.004302194636066123"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.893292923768362,
            "unit": "ns",
            "range": "± 0.2210785805384287"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.31036508580049,
            "unit": "ns",
            "range": "± 0.05817858466439425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 36.4081272482872,
            "unit": "ns",
            "range": "± 0.07083290564296235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.69449162483215,
            "unit": "ns",
            "range": "± 0.3006498930609604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.6255162215481203,
            "unit": "ns",
            "range": "± 0.0016365915781124938"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.107974983751774,
            "unit": "ns",
            "range": "± 0.001061263210661575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0418785971899827,
            "unit": "ns",
            "range": "± 0.013469865547142953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 11.66701877117157,
            "unit": "ns",
            "range": "± 0.04787283472799295"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5486214756965637,
            "unit": "ns",
            "range": "± 0.0058914681672586405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.4269718527793884,
            "unit": "ns",
            "range": "± 0.010680302620847947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 21.960987736781437,
            "unit": "ns",
            "range": "± 0.010200749141165557"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.96039300908645,
            "unit": "ns",
            "range": "± 0.008965380321062538"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.119082033634186,
            "unit": "ns",
            "range": "± 0.07505591545945499"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 591.36115137736,
            "unit": "ns",
            "range": "± 0.8319695570368251"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 69.76054207483928,
            "unit": "ns",
            "range": "± 0.3974137811942158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4722.031239827474,
            "unit": "ns",
            "range": "± 34.405132146567794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 473.90103308359784,
            "unit": "ns",
            "range": "± 12.716063851348329"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 44055.889628092445,
            "unit": "ns",
            "range": "± 87.02846258931532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 29.824613243341446,
            "unit": "ns",
            "range": "± 0.30900990644312254"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 75.53342101971309,
            "unit": "ns",
            "range": "± 0.0721014832916551"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 41.62956032156944,
            "unit": "ns",
            "range": "± 0.14086953895232265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 163.77023768424988,
            "unit": "ns",
            "range": "± 1.1203056346636513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 86.65617209672928,
            "unit": "ns",
            "range": "± 0.011446058144120958"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 104.96429872512817,
            "unit": "ns",
            "range": "± 0.40749356589055385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 317.7134041786194,
            "unit": "ns",
            "range": "± 0.3184507891267708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 636.6638609568278,
            "unit": "ns",
            "range": "± 4.043287033302462"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 304.9134985605876,
            "unit": "ns",
            "range": "± 1.8786808054543238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1398.1017678578694,
            "unit": "ns",
            "range": "± 4.190711127420778"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 828.9444739023844,
            "unit": "ns",
            "range": "± 1.0486407682486352"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 931.2226524353027,
            "unit": "ns",
            "range": "± 12.771266722519467"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5017.176719665527,
            "unit": "ns",
            "range": "± 7.901326158347286"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 7169.6479415893555,
            "unit": "ns",
            "range": "± 138.44194200245744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3652.540719350179,
            "unit": "ns",
            "range": "± 20.9560990318465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18915.656656901043,
            "unit": "ns",
            "range": "± 69.31771424034567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12353.23324584961,
            "unit": "ns",
            "range": "± 70.91633066535196"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7705.35533396403,
            "unit": "ns",
            "range": "± 52.514600334196615"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1793704213780,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 62.81751571098963,
            "unit": "ns",
            "range": "± 4.5058164625397685"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1988.2287317911785,
            "unit": "ns",
            "range": "± 63.87469365299485"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 68.25880044698715,
            "unit": "ns",
            "range": "± 2.8469904113682083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1957.6856486002605,
            "unit": "ns",
            "range": "± 33.062296151910154"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 90.81351900100708,
            "unit": "ns",
            "range": "± 5.6826866372357605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.33233012755712,
            "unit": "ns",
            "range": "± 2.3531485635149516"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 40.372894525527954,
            "unit": "ns",
            "range": "± 1.0841708083021377"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 78.28582654396693,
            "unit": "ns",
            "range": "± 2.4343407373525734"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.287677437067032,
            "unit": "ns",
            "range": "± 0.3494011701746476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 89.540674050649,
            "unit": "ns",
            "range": "± 0.700697637026879"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.50972239176432,
            "unit": "ns",
            "range": "± 0.3278724461605761"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 393.92079973220825,
            "unit": "ns",
            "range": "± 1.9293494653523222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 720.7843481699625,
            "unit": "ns",
            "range": "± 2.5805504146736307"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 17.647053748369217,
            "unit": "ns",
            "range": "± 0.26890020284693"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 665.5513734817505,
            "unit": "ns",
            "range": "± 7.246551444606682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 556.7333354949951,
            "unit": "ns",
            "range": "± 1.6619687973479973"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5904.3081792195635,
            "unit": "ns",
            "range": "± 44.75794561187327"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 14356.430608113607,
            "unit": "ns",
            "range": "± 87.321285507318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 16.863640407721203,
            "unit": "ns",
            "range": "± 0.13535889407744076"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 8084.2594807942705,
            "unit": "ns",
            "range": "± 200.77797534683387"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7575.777681986491,
            "unit": "ns",
            "range": "± 154.131685396444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8963633415599664,
            "unit": "ns",
            "range": "± 0.0007620233947479404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7017545873920122,
            "unit": "ns",
            "range": "± 0.010192345595833981"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3467904676993688,
            "unit": "ns",
            "range": "± 0.0011924690731654984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2160028082629044,
            "unit": "ns",
            "range": "± 0.004721484676652664"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.906550973653793,
            "unit": "ns",
            "range": "± 0.08739652450637346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6173891588846843,
            "unit": "ns",
            "range": "± 0.0007226079322387199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.506166426340739,
            "unit": "ns",
            "range": "± 0.007645946300789364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8561609204610185,
            "unit": "ns",
            "range": "± 0.0027598081670611938"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9454120229085287,
            "unit": "ns",
            "range": "± 0.008260763788145975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6286954129536947,
            "unit": "ns",
            "range": "± 0.0005026256548910599"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.814818047205607,
            "unit": "ns",
            "range": "± 0.017895661051059778"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.311954002380371,
            "unit": "ns",
            "range": "± 0.0006174700889135028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.854267239888509,
            "unit": "ns",
            "range": "± 0.004741616602393429"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 54.34644595781962,
            "unit": "ns",
            "range": "± 0.17751467305595028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6296887874603272,
            "unit": "ns",
            "range": "± 0.0008338723396009883"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.1812489827474,
            "unit": "ns",
            "range": "± 0.3209400344675232"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9428783032099406,
            "unit": "ns",
            "range": "± 0.00031672861642790504"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9434626623789469,
            "unit": "ns",
            "range": "± 0.00033943659481081305"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 1.0056833826700846,
            "unit": "ns",
            "range": "± 0.0006265832496270073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9515939203898113,
            "unit": "ns",
            "range": "± 0.011733830608873078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9431758607228597,
            "unit": "ns",
            "range": "± 0.0005627183952136805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.301535298426947,
            "unit": "ns",
            "range": "± 0.03170734557744453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 199.67378131548563,
            "unit": "ns",
            "range": "± 2.0199613254257223"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 906.7972561518351,
            "unit": "ns",
            "range": "± 2.6339150659710144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 23.01625946164131,
            "unit": "ns",
            "range": "± 0.007126497383316648"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.947035565972328,
            "unit": "ns",
            "range": "± 0.18682822897224383"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.289122278491655,
            "unit": "ns",
            "range": "± 0.018901934966328346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.0614347755909,
            "unit": "ns",
            "range": "± 0.28444876911854966"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.48087541262308,
            "unit": "ns",
            "range": "± 0.26663018822783924"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9986423961818218,
            "unit": "ns",
            "range": "± 0.004288100601303332"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1822900474071503,
            "unit": "ns",
            "range": "± 0.1355150727611423"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.073849589874347,
            "unit": "ns",
            "range": "± 0.002077943588126086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.088717977205912,
            "unit": "ns",
            "range": "± 0.15704397993847025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.551948015888532,
            "unit": "ns",
            "range": "± 0.004710930051976334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.081108512977759,
            "unit": "ns",
            "range": "± 0.0029796347864168337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.198814660310745,
            "unit": "ns",
            "range": "± 0.4467117689608327"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9524129604299865,
            "unit": "ns",
            "range": "± 0.005109937385323899"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.98376526435216,
            "unit": "ns",
            "range": "± 0.25347463375199897"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 630.3884798685709,
            "unit": "ns",
            "range": "± 2.006486897735274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 82.28829034169515,
            "unit": "ns",
            "range": "± 5.0956621062872225"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5026.992785135905,
            "unit": "ns",
            "range": "± 50.92413208835265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 525.9193735122681,
            "unit": "ns",
            "range": "± 39.814080783925746"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45237.464935302734,
            "unit": "ns",
            "range": "± 208.99266731886723"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.613499114910763,
            "unit": "ns",
            "range": "± 1.0048011959041985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 80.39519898096721,
            "unit": "ns",
            "range": "± 1.772259388355626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 43.08463376760483,
            "unit": "ns",
            "range": "± 0.05723134627143297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 227.1952010790507,
            "unit": "ns",
            "range": "± 1.587043616695401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 100.29483012358348,
            "unit": "ns",
            "range": "± 0.9173722431081808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 111.64969861507416,
            "unit": "ns",
            "range": "± 2.390991867876732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 333.03066698710126,
            "unit": "ns",
            "range": "± 3.48049169662835"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 663.3495979309082,
            "unit": "ns",
            "range": "± 35.881640905347176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 310.94765027364093,
            "unit": "ns",
            "range": "± 4.596619759309746"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2278.394301096598,
            "unit": "ns",
            "range": "± 23.258530527259154"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 845.1697050730387,
            "unit": "ns",
            "range": "± 5.261337529164992"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 981.8976364135742,
            "unit": "ns",
            "range": "± 34.677929681905816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5100.612002054851,
            "unit": "ns",
            "range": "± 13.81929153569246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8430.524709065756,
            "unit": "ns",
            "range": "± 107.96493873567162"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3654.9826850891113,
            "unit": "ns",
            "range": "± 54.172817306783394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 32430.077748616535,
            "unit": "ns",
            "range": "± 233.73806835480508"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12943.881790161133,
            "unit": "ns",
            "range": "± 88.55527014522148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8389.955378214518,
            "unit": "ns",
            "range": "± 148.96150157952812"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1793790891935,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 53.340413788954415,
            "unit": "ns",
            "range": "± 0.2770853425833415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1507.3314107259114,
            "unit": "ns",
            "range": "± 8.408503545959135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 54.32537862658501,
            "unit": "ns",
            "range": "± 0.264283838763659"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1612.1131273905437,
            "unit": "ns",
            "range": "± 15.32686334975527"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 63.11577391624451,
            "unit": "ns",
            "range": "± 0.5968389100616371"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 46.21843893329302,
            "unit": "ns",
            "range": "± 2.6056632149421053"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.55961763858795,
            "unit": "ns",
            "range": "± 0.23306400291011792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 55.833537608385086,
            "unit": "ns",
            "range": "± 0.21024005217782246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 12.931230266888937,
            "unit": "ns",
            "range": "± 0.11095674241054966"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 68.86304314931233,
            "unit": "ns",
            "range": "± 0.22521625690823444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 41.02922355135282,
            "unit": "ns",
            "range": "± 0.560568098054971"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 303.86168177922565,
            "unit": "ns",
            "range": "± 8.544344024491329"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 449.5176881154378,
            "unit": "ns",
            "range": "± 13.586896976246496"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 13.185236106316248,
            "unit": "ns",
            "range": "± 0.13058121542304554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 571.3859004974365,
            "unit": "ns",
            "range": "± 1.189686221346711"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 460.2558798789978,
            "unit": "ns",
            "range": "± 2.0799445076530256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4579.144287109375,
            "unit": "ns",
            "range": "± 29.851435931209625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6033.736844380696,
            "unit": "ns",
            "range": "± 83.98648006456578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 13.329877038796743,
            "unit": "ns",
            "range": "± 0.18296009293447335"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6124.37494913737,
            "unit": "ns",
            "range": "± 180.51352577678807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5737.121686299642,
            "unit": "ns",
            "range": "± 72.1940686434101"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.4992275610566139,
            "unit": "ns",
            "range": "± 0.001989384455321404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.3988211912413438,
            "unit": "ns",
            "range": "± 0.012288456521064441"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.41498103737831116,
            "unit": "ns",
            "range": "± 0.012060522399758423"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9951528608798981,
            "unit": "ns",
            "range": "± 0.002609027276004444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.983535880843798,
            "unit": "ns",
            "range": "± 0.09126697068804066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.23315647761027,
            "unit": "ns",
            "range": "± 0.022669364001284952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.9178418324788413,
            "unit": "ns",
            "range": "± 0.0021554353106190993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.5131204795837405,
            "unit": "ns",
            "range": "± 0.019970960382643975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7863832724889118,
            "unit": "ns",
            "range": "± 0.0006020253082957171"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5505852044423422,
            "unit": "ns",
            "range": "± 0.00024407652694156577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.5863537012736002,
            "unit": "ns",
            "range": "± 0.004356802383157857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.360436383565267,
            "unit": "ns",
            "range": "± 0.0034468755583259127"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.463622191111247,
            "unit": "ns",
            "range": "± 0.0022103977779879755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.033153623342514,
            "unit": "ns",
            "range": "± 0.19941260131194247"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5504889446894328,
            "unit": "ns",
            "range": "± 0.000610232879442707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 33.090738167365394,
            "unit": "ns",
            "range": "± 0.26343158799630784"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7359536774953206,
            "unit": "ns",
            "range": "± 0.001158531577523047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7358309806187947,
            "unit": "ns",
            "range": "± 0.00020233160401479468"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.7739991057713826,
            "unit": "ns",
            "range": "± 0.00040234988645609514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8296838881174723,
            "unit": "ns",
            "range": "± 0.0022999259558984493"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.825575450261434,
            "unit": "ns",
            "range": "± 0.00019161121669902296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 12.982086350520452,
            "unit": "ns",
            "range": "± 0.034592179650644546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 155.47623459498087,
            "unit": "ns",
            "range": "± 2.395507413241404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 796.9523185094198,
            "unit": "ns",
            "range": "± 1.801665956165346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.538435121377308,
            "unit": "ns",
            "range": "± 0.007788400922348834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.584159309665361,
            "unit": "ns",
            "range": "± 0.01218539164916609"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.180425514777502,
            "unit": "ns",
            "range": "± 0.04622039574840131"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.19770661989848,
            "unit": "ns",
            "range": "± 0.013660033292478644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 121.68635574976604,
            "unit": "ns",
            "range": "± 0.134656836374574"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.4444560122986634,
            "unit": "ns",
            "range": "± 0.009406750767833275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.612096435079972,
            "unit": "ns",
            "range": "± 0.009541531929120592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7444589026272297,
            "unit": "ns",
            "range": "± 0.003920466191597753"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.50364171465238,
            "unit": "ns",
            "range": "± 0.03078123606478025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.08288266758124,
            "unit": "ns",
            "range": "± 0.002706638776024504"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.5186854153871536,
            "unit": "ns",
            "range": "± 0.017657965408253085"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.514614860216778,
            "unit": "ns",
            "range": "± 0.08960020557439219"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.5310523087779682,
            "unit": "ns",
            "range": "± 0.07900799822547123"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 19.57153332233429,
            "unit": "ns",
            "range": "± 0.08066782619146035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 422.97038888931274,
            "unit": "ns",
            "range": "± 0.9066334629338075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 53.053266694148384,
            "unit": "ns",
            "range": "± 0.8616907904580937"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3458.757919947306,
            "unit": "ns",
            "range": "± 123.52693202135231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 407.91245635350543,
            "unit": "ns",
            "range": "± 8.29127151844521"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 30644.253326416016,
            "unit": "ns",
            "range": "± 326.30367052067095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.074920217196148,
            "unit": "ns",
            "range": "± 0.024782242527326075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 63.45914556582769,
            "unit": "ns",
            "range": "± 0.165262624825141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 33.314432402451835,
            "unit": "ns",
            "range": "± 0.03662457625714622"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 177.65829737981161,
            "unit": "ns",
            "range": "± 2.8723557124725216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 63.15213495492935,
            "unit": "ns",
            "range": "± 0.21633441666240474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 66.16204317410786,
            "unit": "ns",
            "range": "± 0.5240534056394288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 276.2688051859538,
            "unit": "ns",
            "range": "± 0.9344227952990203"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 526.686645825704,
            "unit": "ns",
            "range": "± 7.13149657558139"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 249.72488371531168,
            "unit": "ns",
            "range": "± 3.058806965997969"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1950.855977376302,
            "unit": "ns",
            "range": "± 69.36665605656655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 407.6506878534953,
            "unit": "ns",
            "range": "± 5.2966853045645585"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 420.76614570617676,
            "unit": "ns",
            "range": "± 3.9064670085734403"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4391.558870951335,
            "unit": "ns",
            "range": "± 59.10933444618064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6062.658381144206,
            "unit": "ns",
            "range": "± 102.19429247701476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3372.625082651774,
            "unit": "ns",
            "range": "± 150.74656921722206"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 29573.045288085938,
            "unit": "ns",
            "range": "± 90.87694717653594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5693.878196716309,
            "unit": "ns",
            "range": "± 110.47065340282623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6314.827105204265,
            "unit": "ns",
            "range": "± 199.22135502365103"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1793877280338,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 58.27194823821386,
            "unit": "ns",
            "range": "± 0.4464393096637548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1908.375576019287,
            "unit": "ns",
            "range": "± 62.02904701409994"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 70.98914072910945,
            "unit": "ns",
            "range": "± 5.661712525046869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2053.770907084147,
            "unit": "ns",
            "range": "± 24.721499987991475"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 91.63132667541504,
            "unit": "ns",
            "range": "± 2.534327314172263"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 58.2551828622818,
            "unit": "ns",
            "range": "± 0.7540102219328433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 59.12492301066717,
            "unit": "ns",
            "range": "± 0.11092311118521804"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 76.32336201270421,
            "unit": "ns",
            "range": "± 2.6193598918847316"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.34808298945427,
            "unit": "ns",
            "range": "± 0.2468124094639308"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 91.74288020531337,
            "unit": "ns",
            "range": "± 0.7881127493096277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.81613420446714,
            "unit": "ns",
            "range": "± 0.8013801827410049"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 398.36279884974164,
            "unit": "ns",
            "range": "± 4.797892767139856"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 698.7649685541788,
            "unit": "ns",
            "range": "± 2.2988725195545725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 16.20976796746254,
            "unit": "ns",
            "range": "± 0.22595056619122675"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 623.0234562555949,
            "unit": "ns",
            "range": "± 16.582608348100727"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 542.7135155995687,
            "unit": "ns",
            "range": "± 5.206689512078181"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5519.565745035808,
            "unit": "ns",
            "range": "± 33.24411141128238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 14196.459543863932,
            "unit": "ns",
            "range": "± 502.88658464776665"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 16.256294926007588,
            "unit": "ns",
            "range": "± 0.21779732123076956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7883.22482808431,
            "unit": "ns",
            "range": "± 169.68944247424858"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7237.786331176758,
            "unit": "ns",
            "range": "± 48.94373321461787"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8935663575927416,
            "unit": "ns",
            "range": "± 0.002002193588469555"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.681989062577486,
            "unit": "ns",
            "range": "± 0.0031787382083824844"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35627039273579914,
            "unit": "ns",
            "range": "± 0.011756811072304415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2060150367518265,
            "unit": "ns",
            "range": "± 0.0019356031840720423"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.881617223223051,
            "unit": "ns",
            "range": "± 0.12677281735624285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.632272221883138,
            "unit": "ns",
            "range": "± 0.03030732221842241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4971841278076172,
            "unit": "ns",
            "range": "± 0.0026437722729665144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8463962338765456,
            "unit": "ns",
            "range": "± 0.012165758976322478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9392362731297811,
            "unit": "ns",
            "range": "± 0.0005393030701309926"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6300431311925253,
            "unit": "ns",
            "range": "± 0.001928496278024604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8031975218454999,
            "unit": "ns",
            "range": "± 0.003801335671151221"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.313417864481608,
            "unit": "ns",
            "range": "± 0.01330363947724142"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8523005523681637,
            "unit": "ns",
            "range": "± 0.00443831558110189"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 55.3530001839002,
            "unit": "ns",
            "range": "± 0.35167164892658204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6291062593460083,
            "unit": "ns",
            "range": "± 0.0010067219309984848"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.92878065506617,
            "unit": "ns",
            "range": "± 0.14075202010335283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.941142465909322,
            "unit": "ns",
            "range": "± 0.0006753763763817394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9416480404535928,
            "unit": "ns",
            "range": "± 0.0010441989687771062"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9981025339762369,
            "unit": "ns",
            "range": "± 0.0011258326079648827"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9417205794652302,
            "unit": "ns",
            "range": "± 0.0003982195347092977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9533051932652791,
            "unit": "ns",
            "range": "± 0.020965211857148097"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.352232952912649,
            "unit": "ns",
            "range": "± 0.16155484068772866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 216.07151397069296,
            "unit": "ns",
            "range": "± 2.165839996664091"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 857.2531429926554,
            "unit": "ns",
            "range": "± 5.104315073464594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.848551829655964,
            "unit": "ns",
            "range": "± 0.04129784759312533"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 14.017092953125635,
            "unit": "ns",
            "range": "± 0.021560544987773864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.303086012601852,
            "unit": "ns",
            "range": "± 0.044497503263473404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.53629058599472,
            "unit": "ns",
            "range": "± 0.2987419608097401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 197.41692399978638,
            "unit": "ns",
            "range": "± 0.5295326171755107"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.990307526042064,
            "unit": "ns",
            "range": "± 0.0031399484508875773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1048769851525626,
            "unit": "ns",
            "range": "± 0.005214051224003857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.027057943244775,
            "unit": "ns",
            "range": "± 0.00635456033232043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.093503127495447,
            "unit": "ns",
            "range": "± 0.12551042741264434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5160632133483887,
            "unit": "ns",
            "range": "± 0.0021828129432894653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7071011289954185,
            "unit": "ns",
            "range": "± 0.003881300722685794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.26807050903638,
            "unit": "ns",
            "range": "± 0.20623820240955817"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9222482815384865,
            "unit": "ns",
            "range": "± 0.0047653646802912186"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.523806889851887,
            "unit": "ns",
            "range": "± 0.12904874958781865"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 626.2746098836263,
            "unit": "ns",
            "range": "± 2.857949535845231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 83.28814373413722,
            "unit": "ns",
            "range": "± 2.6715431961340954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4976.106424967448,
            "unit": "ns",
            "range": "± 67.88601902315118"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 500.33337148030597,
            "unit": "ns",
            "range": "± 21.3061088680795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45700.75767008463,
            "unit": "ns",
            "range": "± 133.95167570741674"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.783169329166412,
            "unit": "ns",
            "range": "± 0.42893128982699186"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 85.50101053714752,
            "unit": "ns",
            "range": "± 0.8880684413544497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 45.02064083019892,
            "unit": "ns",
            "range": "± 0.58480263569322"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 224.53437074025473,
            "unit": "ns",
            "range": "± 2.605927233798825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 103.66924734910329,
            "unit": "ns",
            "range": "± 2.8979126559532298"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 109.87926721572876,
            "unit": "ns",
            "range": "± 0.6028365382364061"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 352.8419311841329,
            "unit": "ns",
            "range": "± 2.7478960024453594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 697.3969402313232,
            "unit": "ns",
            "range": "± 3.217893184289271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 335.0785086949666,
            "unit": "ns",
            "range": "± 3.9549700253430045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2386.224189758301,
            "unit": "ns",
            "range": "± 19.85327473372247"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 890.7578109105428,
            "unit": "ns",
            "range": "± 2.640073308542285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 987.8156776428223,
            "unit": "ns",
            "range": "± 20.14862500678753"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5221.462788899739,
            "unit": "ns",
            "range": "± 35.67298282673743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 7350.621322631836,
            "unit": "ns",
            "range": "± 89.02579467299906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 4535.31416575114,
            "unit": "ns",
            "range": "± 95.20968718500468"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 33152.20955403646,
            "unit": "ns",
            "range": "± 185.09135530207467"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 13265.139063517252,
            "unit": "ns",
            "range": "± 124.37102625772329"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7857.995992024739,
            "unit": "ns",
            "range": "± 130.75620084020437"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1793963588148,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 70.09643300374348,
            "unit": "ns",
            "range": "± 1.29179297548828"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2545.0110193888345,
            "unit": "ns",
            "range": "± 34.82354286891579"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 74.38743058840434,
            "unit": "ns",
            "range": "± 1.1428996762589463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2819.435801188151,
            "unit": "ns",
            "range": "± 184.8632612301688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 86.69005799293518,
            "unit": "ns",
            "range": "± 0.5481907775270628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.53482242425283,
            "unit": "ns",
            "range": "± 0.6616666919608694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 56.27388562758764,
            "unit": "ns",
            "range": "± 0.1980227111238758"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 85.29234592119853,
            "unit": "ns",
            "range": "± 0.6948615669058749"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 19.048892160256703,
            "unit": "ns",
            "range": "± 0.1134046317979577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 103.2398828069369,
            "unit": "ns",
            "range": "± 0.2772136920821438"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 68.09946944316228,
            "unit": "ns",
            "range": "± 0.2999186835784588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 597.029283841451,
            "unit": "ns",
            "range": "± 5.604458390457951"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 800.1374336878458,
            "unit": "ns",
            "range": "± 8.863669497460373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 20.12028059363365,
            "unit": "ns",
            "range": "± 0.15432182623291366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 897.371574083964,
            "unit": "ns",
            "range": "± 4.421144567766259"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 729.6741409301758,
            "unit": "ns",
            "range": "± 2.390721726757409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 9161.407409667969,
            "unit": "ns",
            "range": "± 37.183203214788115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 11784.963628133139,
            "unit": "ns",
            "range": "± 83.80783139912599"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 19.549829870462418,
            "unit": "ns",
            "range": "± 0.006242559005525904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 13003.992904663086,
            "unit": "ns",
            "range": "± 65.48972158000548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 11158.671712239584,
            "unit": "ns",
            "range": "± 52.17228411755582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.2773262808720271,
            "unit": "ns",
            "range": "± 0.0030273445516465244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.27323376139005023,
            "unit": "ns",
            "range": "± 0.00044159387988371916"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.282685703287522,
            "unit": "ns",
            "range": "± 0.013879762242943947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.7695809155702591,
            "unit": "ns",
            "range": "± 0.004545811625615039"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 12.700873757402102,
            "unit": "ns",
            "range": "± 0.1212399566743745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2129935620625814,
            "unit": "ns",
            "range": "± 0.002522135835587424"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.8533590984344481,
            "unit": "ns",
            "range": "± 0.004018928992873401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4173541717529297,
            "unit": "ns",
            "range": "± 0.009186881268102567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.8825828196207682,
            "unit": "ns",
            "range": "± 0.005315972085213975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5842690219879151,
            "unit": "ns",
            "range": "± 0.0005289505469610559"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.690994316736857,
            "unit": "ns",
            "range": "± 0.004985176892484854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.2121870028177892,
            "unit": "ns",
            "range": "± 0.0007599820613132437"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4107820370992026,
            "unit": "ns",
            "range": "± 0.0006333907914049503"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 57.58233970403671,
            "unit": "ns",
            "range": "± 0.23029087756516223"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.8630699033737184,
            "unit": "ns",
            "range": "± 0.00026430947537408017"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 36.033890545368195,
            "unit": "ns",
            "range": "± 0.5092380056704271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.8750818678538005,
            "unit": "ns",
            "range": "± 0.00032322148537403946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.8746973085403443,
            "unit": "ns",
            "range": "± 0.000982384842435859"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 1.1580387306213378,
            "unit": "ns",
            "range": "± 0.00938582754905949"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0652073758443195,
            "unit": "ns",
            "range": "± 0.03839651943077488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.4350529276529949,
            "unit": "ns",
            "range": "± 0.0015481449924750073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 15.73019814491272,
            "unit": "ns",
            "range": "± 0.019199631472953716"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 213.7217893600464,
            "unit": "ns",
            "range": "± 2.819166912660388"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1006.5555216471354,
            "unit": "ns",
            "range": "± 1.9628363341705906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.571307162443798,
            "unit": "ns",
            "range": "± 0.09157185790591327"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 14.186182936032614,
            "unit": "ns",
            "range": "± 0.024253337775367978"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.15758535762628,
            "unit": "ns",
            "range": "± 0.0176958739856812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 24.291036556164425,
            "unit": "ns",
            "range": "± 0.1057317031816021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 165.94957002003989,
            "unit": "ns",
            "range": "± 0.8141510760704908"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.8812821010748545,
            "unit": "ns",
            "range": "± 0.0008175943350017212"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.0341627647479374,
            "unit": "ns",
            "range": "± 0.012621712662708789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.27638719355066615,
            "unit": "ns",
            "range": "± 0.002171312283227134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.203292300303778,
            "unit": "ns",
            "range": "± 0.032354871674465546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.240773191054662,
            "unit": "ns",
            "range": "± 0.03175682963156124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.081612702459097,
            "unit": "ns",
            "range": "± 0.0022300734061152325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.36251665155093,
            "unit": "ns",
            "range": "± 0.16799542772714976"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.0218719889720282,
            "unit": "ns",
            "range": "± 0.0053319420148021535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 35.339407642682396,
            "unit": "ns",
            "range": "± 0.1638513481719927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 631.7360363006592,
            "unit": "ns",
            "range": "± 1.218028996123209"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 121.11298418045044,
            "unit": "ns",
            "range": "± 2.5622856351759453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4763.613283793132,
            "unit": "ns",
            "range": "± 1.2788974945113443"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 940.937686920166,
            "unit": "ns",
            "range": "± 22.250808569454968"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 48749.19761149088,
            "unit": "ns",
            "range": "± 174.41700772328"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 54.619147618611656,
            "unit": "ns",
            "range": "± 0.1237307338346237"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 92.06581685940425,
            "unit": "ns",
            "range": "± 0.5086108964321745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 51.58788619438807,
            "unit": "ns",
            "range": "± 0.07163503883891979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 243.32184187571207,
            "unit": "ns",
            "range": "± 0.7494531101667302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 100.23918330669403,
            "unit": "ns",
            "range": "± 0.5139441501571325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 116.37352605660756,
            "unit": "ns",
            "range": "± 0.8161625691864998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 585.7804094950358,
            "unit": "ns",
            "range": "± 2.4451255451589704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 848.67564868927,
            "unit": "ns",
            "range": "± 3.139528358361703"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 453.22213705380756,
            "unit": "ns",
            "range": "± 2.398802237239633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2463.363900502523,
            "unit": "ns",
            "range": "± 7.225628931355079"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 758.4389108022054,
            "unit": "ns",
            "range": "± 2.719839531327107"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1034.111312866211,
            "unit": "ns",
            "range": "± 3.157811652190334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 8942.000096638998,
            "unit": "ns",
            "range": "± 2.215242263461168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 12493.539967854818,
            "unit": "ns",
            "range": "± 34.27788292021074"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 6351.447367350261,
            "unit": "ns",
            "range": "± 122.25315868007198"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 34604.98445638021,
            "unit": "ns",
            "range": "± 89.0657502092106"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 10911.49696858724,
            "unit": "ns",
            "range": "± 49.47128864979801"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 14811.169469197592,
            "unit": "ns",
            "range": "± 199.07113126911116"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794047577689,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 65.85403009255727,
            "unit": "ns",
            "range": "± 2.6786816005735306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1854.8375778198242,
            "unit": "ns",
            "range": "± 12.251852684150988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 71.46796532471974,
            "unit": "ns",
            "range": "± 0.7032538763712028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2125.449373881022,
            "unit": "ns",
            "range": "± 33.32578662339184"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 95.66591197252274,
            "unit": "ns",
            "range": "± 0.7260194549907153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.53035640716553,
            "unit": "ns",
            "range": "± 0.8433790119028257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 40.022201697031655,
            "unit": "ns",
            "range": "± 0.16325251197854374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 77.91866779327393,
            "unit": "ns",
            "range": "± 0.4582050235305754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 17.37597582737605,
            "unit": "ns",
            "range": "± 0.0977468625293034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 91.7385271191597,
            "unit": "ns",
            "range": "± 0.09687389614131457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 52.0607520143191,
            "unit": "ns",
            "range": "± 0.249520803454368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 406.72924025853473,
            "unit": "ns",
            "range": "± 4.740404657474401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 730.814287185669,
            "unit": "ns",
            "range": "± 8.130481524332028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 17.321842223405838,
            "unit": "ns",
            "range": "± 0.1530062936811627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 668.8660580317179,
            "unit": "ns",
            "range": "± 3.7880220969873304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 567.8706906636556,
            "unit": "ns",
            "range": "± 3.398275742174961"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5962.061576843262,
            "unit": "ns",
            "range": "± 54.356952343768285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 14887.537150065104,
            "unit": "ns",
            "range": "± 183.3943726141634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 19.975848843653996,
            "unit": "ns",
            "range": "± 3.676849213364798"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 8691.012557983398,
            "unit": "ns",
            "range": "± 33.54099228419755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7901.297281901042,
            "unit": "ns",
            "range": "± 106.50469656744997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8957351172963778,
            "unit": "ns",
            "range": "± 0.0008655576602240295"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6863824104269346,
            "unit": "ns",
            "range": "± 0.008004722209513808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3562958153585593,
            "unit": "ns",
            "range": "± 0.002023070548129638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2113280817866325,
            "unit": "ns",
            "range": "± 0.005830685195416644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 12.23913791278998,
            "unit": "ns",
            "range": "± 0.07472895127086007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.615538101196289,
            "unit": "ns",
            "range": "± 0.0005119580515122155"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.497555372873942,
            "unit": "ns",
            "range": "± 0.0004240970741633028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8552694142659507,
            "unit": "ns",
            "range": "± 0.029078846002889472"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9391315129597982,
            "unit": "ns",
            "range": "± 0.0009407734141051855"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6276959985097249,
            "unit": "ns",
            "range": "± 0.0003319202683560736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8005369517008463,
            "unit": "ns",
            "range": "± 0.00030967020432901227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3067074419657394,
            "unit": "ns",
            "range": "± 0.0003877796453703411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8419807319641115,
            "unit": "ns",
            "range": "± 0.0023975342503743313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 61.414682586987816,
            "unit": "ns",
            "range": "± 0.438483245067262"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6296515544255574,
            "unit": "ns",
            "range": "± 0.0008594358535391458"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.945170839627586,
            "unit": "ns",
            "range": "± 0.1790700786472513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9476382296880086,
            "unit": "ns",
            "range": "± 0.01263716540406139"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9410559161504111,
            "unit": "ns",
            "range": "± 0.0011830773470573317"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 1.005467560450236,
            "unit": "ns",
            "range": "± 0.00045928194798688563"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9433923606872558,
            "unit": "ns",
            "range": "± 0.000046203299971951736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9420531454086304,
            "unit": "ns",
            "range": "± 0.00104510610964771"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.009692390759787,
            "unit": "ns",
            "range": "± 0.11269087576604032"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 217.77665400505066,
            "unit": "ns",
            "range": "± 1.1105145332465416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 933.1630325317383,
            "unit": "ns",
            "range": "± 1.4787227678714814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.79503591855367,
            "unit": "ns",
            "range": "± 0.017560478516187434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.944464226563772,
            "unit": "ns",
            "range": "± 0.24268903688214685"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.277082731326422,
            "unit": "ns",
            "range": "± 0.020373179802930037"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.26514951388041,
            "unit": "ns",
            "range": "± 0.0893210477272667"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 196.59177549680075,
            "unit": "ns",
            "range": "± 0.04956152126185636"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.8993469191094239,
            "unit": "ns",
            "range": "± 0.0013027743102661808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.119761437177658,
            "unit": "ns",
            "range": "± 0.02519081685849942"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0351377439995606,
            "unit": "ns",
            "range": "± 0.002459273583215779"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.655575027068457,
            "unit": "ns",
            "range": "± 0.060944541838399785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.2528830679754415,
            "unit": "ns",
            "range": "± 0.0015959035031825912"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.07916342963775,
            "unit": "ns",
            "range": "± 0.00240586723636954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.805696934461594,
            "unit": "ns",
            "range": "± 0.14473974699823508"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9036403596401215,
            "unit": "ns",
            "range": "± 0.0075333611495436385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 31.393063684304554,
            "unit": "ns",
            "range": "± 0.25919297674510366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 652.8547264734904,
            "unit": "ns",
            "range": "± 2.1205390964288973"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 92.20306044816971,
            "unit": "ns",
            "range": "± 1.6762497019317348"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5126.014981587728,
            "unit": "ns",
            "range": "± 27.73075812575166"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 697.247740427653,
            "unit": "ns",
            "range": "± 20.389821211387044"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 48571.37316894531,
            "unit": "ns",
            "range": "± 119.89732471903413"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 35.484665463368096,
            "unit": "ns",
            "range": "± 0.12963934161710222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 84.34049997727077,
            "unit": "ns",
            "range": "± 0.4156651917177141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 47.383294343948364,
            "unit": "ns",
            "range": "± 0.1683840396746671"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 241.5484617551168,
            "unit": "ns",
            "range": "± 0.6239274557751977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 107.93197911977768,
            "unit": "ns",
            "range": "± 0.5811123453516623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 121.32912596066792,
            "unit": "ns",
            "range": "± 0.8839303057655649"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 369.68459129333496,
            "unit": "ns",
            "range": "± 1.2851843341819291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 723.9767665863037,
            "unit": "ns",
            "range": "± 6.7784162459028465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 348.691454410553,
            "unit": "ns",
            "range": "± 0.702671568359644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2448.040915171305,
            "unit": "ns",
            "range": "± 8.402726738407182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 917.3986539840698,
            "unit": "ns",
            "range": "± 1.3273105933566927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1129.313965479533,
            "unit": "ns",
            "range": "± 8.247235418707739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5774.487047831218,
            "unit": "ns",
            "range": "± 34.93760687182209"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8580.97087097168,
            "unit": "ns",
            "range": "± 193.534948046744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 4967.305740356445,
            "unit": "ns",
            "range": "± 36.7168089597034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 35525.50351969401,
            "unit": "ns",
            "range": "± 133.49587299019385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 13385.027043660482,
            "unit": "ns",
            "range": "± 14.931864466716554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 9608.664672851562,
            "unit": "ns",
            "range": "± 172.24971439744456"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794134468613,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 57.67081731557846,
            "unit": "ns",
            "range": "± 0.25774817855166154"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1997.983814239502,
            "unit": "ns",
            "range": "± 78.73622688525617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 62.18387180566788,
            "unit": "ns",
            "range": "± 0.32624252664651265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2060.2017415364585,
            "unit": "ns",
            "range": "± 117.68949635670012"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 86.77863605817159,
            "unit": "ns",
            "range": "± 0.41245882100476866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 55.1323055823644,
            "unit": "ns",
            "range": "± 0.23734872354190198"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.39037597179413,
            "unit": "ns",
            "range": "± 0.2849067661442337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 71.14905526240666,
            "unit": "ns",
            "range": "± 0.1638158843339583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.258985648552576,
            "unit": "ns",
            "range": "± 0.08238859567290302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 87.05050327380498,
            "unit": "ns",
            "range": "± 0.37907426760582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 48.71884521842003,
            "unit": "ns",
            "range": "± 0.08452839492834646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 382.0625475247701,
            "unit": "ns",
            "range": "± 4.06847342189822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 700.4143015543619,
            "unit": "ns",
            "range": "± 5.801571614855382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.1006088356177,
            "unit": "ns",
            "range": "± 0.09400405521210828"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 581.2458451588949,
            "unit": "ns",
            "range": "± 4.380072513820802"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 516.3723243077596,
            "unit": "ns",
            "range": "± 1.093433834033678"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5290.892819722493,
            "unit": "ns",
            "range": "± 16.353227991793613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13559.363805135092,
            "unit": "ns",
            "range": "± 86.05404747599125"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.29700775941213,
            "unit": "ns",
            "range": "± 0.06438724147367711"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7381.976219177246,
            "unit": "ns",
            "range": "± 25.260022208630314"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7095.366277058919,
            "unit": "ns",
            "range": "± 105.16433368648686"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8953383030990759,
            "unit": "ns",
            "range": "± 0.0013877986494751605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6883042727907499,
            "unit": "ns",
            "range": "± 0.0007429953540017985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3496011321743329,
            "unit": "ns",
            "range": "± 0.0030523937781764985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.213349599391222,
            "unit": "ns",
            "range": "± 0.005459154773566648"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.692408810059229,
            "unit": "ns",
            "range": "± 0.2172172797379001"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6142923304239907,
            "unit": "ns",
            "range": "± 0.0015602494334744639"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4957020200093587,
            "unit": "ns",
            "range": "± 0.0025197704450814315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8555360221862798,
            "unit": "ns",
            "range": "± 0.006124549181905791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9419289528528849,
            "unit": "ns",
            "range": "± 0.0014632167331029063"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6280352595647176,
            "unit": "ns",
            "range": "± 0.0002219332104090395"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.801642122268677,
            "unit": "ns",
            "range": "± 0.004979013800244033"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3046000785827636,
            "unit": "ns",
            "range": "± 0.0013443222379083339"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.877415626525879,
            "unit": "ns",
            "range": "± 0.04622544089080781"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 55.21176892518997,
            "unit": "ns",
            "range": "± 0.03539684284840486"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6281176722844442,
            "unit": "ns",
            "range": "± 0.0004724832560431588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.35517064730326,
            "unit": "ns",
            "range": "± 0.2035048674616788"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9416461242039998,
            "unit": "ns",
            "range": "± 0.0013892685265323103"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9397105112075805,
            "unit": "ns",
            "range": "± 0.0003755105154482622"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9571807301839192,
            "unit": "ns",
            "range": "± 0.00519707008321937"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9433509683609009,
            "unit": "ns",
            "range": "± 0.0023638269891366184"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.939988478978475,
            "unit": "ns",
            "range": "± 0.00016653282864352294"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.18394140402476,
            "unit": "ns",
            "range": "± 0.03851640685444509"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 185.5351505279541,
            "unit": "ns",
            "range": "± 1.3647240065568582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 870.1718807220459,
            "unit": "ns",
            "range": "± 2.3630855963102233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.792408049106598,
            "unit": "ns",
            "range": "± 0.07879301647855969"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.753176291783651,
            "unit": "ns",
            "range": "± 0.036159864525618"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.29042741159598,
            "unit": "ns",
            "range": "± 0.017874010890756346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 36.20760162671407,
            "unit": "ns",
            "range": "± 0.054369155143433594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 196.9354957739512,
            "unit": "ns",
            "range": "± 0.15732480527003267"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9871217148999374,
            "unit": "ns",
            "range": "± 0.002962111368190903"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.104991147915522,
            "unit": "ns",
            "range": "± 0.00041222866443187155"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.021604726711909,
            "unit": "ns",
            "range": "± 0.00045763488908138187"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.195291096965471,
            "unit": "ns",
            "range": "± 0.0386544258442842"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5454824194312096,
            "unit": "ns",
            "range": "± 0.0034320195433200414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.0879559939106307,
            "unit": "ns",
            "range": "± 0.018189824803303608"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.17938130100568,
            "unit": "ns",
            "range": "± 0.04657786149827377"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9157678236564,
            "unit": "ns",
            "range": "± 0.005925722365954021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 28.79339192310969,
            "unit": "ns",
            "range": "± 0.06317645374196078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 599.0217078526815,
            "unit": "ns",
            "range": "± 2.4518988998016655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 70.17655098438263,
            "unit": "ns",
            "range": "± 0.2959550202833403"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4643.314860026042,
            "unit": "ns",
            "range": "± 28.759314523194917"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 441.84787638982135,
            "unit": "ns",
            "range": "± 2.648624403969818"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 44464.93103027344,
            "unit": "ns",
            "range": "± 235.26377318925066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.328410764535267,
            "unit": "ns",
            "range": "± 0.1644781175971972"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 75.44856280088425,
            "unit": "ns",
            "range": "± 1.2821464540350485"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 42.17760273814201,
            "unit": "ns",
            "range": "± 0.07638539942296454"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 217.81332230567932,
            "unit": "ns",
            "range": "± 0.8181185829554521"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 97.50878643989563,
            "unit": "ns",
            "range": "± 0.35453921135630995"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 106.18141122659047,
            "unit": "ns",
            "range": "± 0.8847943024729147"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 316.632212638855,
            "unit": "ns",
            "range": "± 1.7346717501874647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 712.452241897583,
            "unit": "ns",
            "range": "± 2.8137363161969233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 302.5164572397868,
            "unit": "ns",
            "range": "± 1.2100854878222318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2308.34783299764,
            "unit": "ns",
            "range": "± 40.364095029585776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 822.9495709737142,
            "unit": "ns",
            "range": "± 0.40114741348020233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 918.9942509333292,
            "unit": "ns",
            "range": "± 6.3262217976335515"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4997.89539082845,
            "unit": "ns",
            "range": "± 16.85082531870857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6794.62649790446,
            "unit": "ns",
            "range": "± 50.146363021934704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3586.2904739379883,
            "unit": "ns",
            "range": "± 14.008817952070247"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 31962.753814697266,
            "unit": "ns",
            "range": "± 90.32088274621476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12558.90737915039,
            "unit": "ns",
            "range": "± 83.05229229543279"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7372.033126831055,
            "unit": "ns",
            "range": "± 6.485871933181581"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794225269778,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 60.70094714562098,
            "unit": "ns",
            "range": "± 0.24157245532017144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2011.9684575398762,
            "unit": "ns",
            "range": "± 48.67123727825653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 62.360687692960106,
            "unit": "ns",
            "range": "± 0.4613012738901945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2066.869916280111,
            "unit": "ns",
            "range": "± 35.68950339535792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 85.99367998043697,
            "unit": "ns",
            "range": "± 0.9233326448340535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 56.86919208367666,
            "unit": "ns",
            "range": "± 0.1915649430534954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.36498914162318,
            "unit": "ns",
            "range": "± 0.1325811276797276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 73.13952354590099,
            "unit": "ns",
            "range": "± 0.23504813714620146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.498480796813965,
            "unit": "ns",
            "range": "± 0.34241803285914474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 90.14546064535777,
            "unit": "ns",
            "range": "± 1.2341396634840023"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 55.06612447897593,
            "unit": "ns",
            "range": "± 0.07928424095741697"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 394.8823874791463,
            "unit": "ns",
            "range": "± 5.2541465081311"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 691.1688782374064,
            "unit": "ns",
            "range": "± 3.5532575188231763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.82872360944748,
            "unit": "ns",
            "range": "± 0.22863729572628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 611.4847780863444,
            "unit": "ns",
            "range": "± 5.461178281344425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 533.6079683303833,
            "unit": "ns",
            "range": "± 5.001377131209918"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5417.65340423584,
            "unit": "ns",
            "range": "± 40.50609547432451"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13886.176920572916,
            "unit": "ns",
            "range": "± 100.84001426357534"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.844459414482117,
            "unit": "ns",
            "range": "± 0.05748814710723953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7635.578903198242,
            "unit": "ns",
            "range": "± 24.109920290735996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7487.211598714192,
            "unit": "ns",
            "range": "± 316.18351868392466"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8952156007289886,
            "unit": "ns",
            "range": "± 0.0017983065665407015"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.684242827196916,
            "unit": "ns",
            "range": "± 0.008224457929219454"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3526218918462594,
            "unit": "ns",
            "range": "± 0.0031953129697928095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.217125903815031,
            "unit": "ns",
            "range": "± 0.006009317177765605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.976536010702452,
            "unit": "ns",
            "range": "± 0.15644505407741643"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6135574455261232,
            "unit": "ns",
            "range": "± 0.0016371878327132248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5269863408406574,
            "unit": "ns",
            "range": "± 0.033706184969530144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.850437431335449,
            "unit": "ns",
            "range": "± 0.02144449658641278"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9409010410308838,
            "unit": "ns",
            "range": "± 0.0012098150806995988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.636850728670756,
            "unit": "ns",
            "range": "± 0.006606599975927921"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8005502885182698,
            "unit": "ns",
            "range": "± 0.001566778658489834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3028478711446128,
            "unit": "ns",
            "range": "± 0.00017948455914715394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.843361394246419,
            "unit": "ns",
            "range": "± 0.004845267667335621"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 53.966456631819405,
            "unit": "ns",
            "range": "± 0.20544269759032202"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6594801476796469,
            "unit": "ns",
            "range": "± 0.0004370354374691583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 45.873237470785774,
            "unit": "ns",
            "range": "± 0.10952582538214617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9394092919031779,
            "unit": "ns",
            "range": "± 0.00033342370883327865"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9419381914138794,
            "unit": "ns",
            "range": "± 0.0008985077648178287"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9524980198542276,
            "unit": "ns",
            "range": "± 0.016697177431622988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.942735146522522,
            "unit": "ns",
            "range": "± 0.0016367758316614821"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.941119044303894,
            "unit": "ns",
            "range": "± 0.00015030340654097774"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.442203263441721,
            "unit": "ns",
            "range": "± 0.2886198815301022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 189.48494561513266,
            "unit": "ns",
            "range": "± 2.408188372051083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 850.0383806228638,
            "unit": "ns",
            "range": "± 3.0785596530921175"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.78839139143626,
            "unit": "ns",
            "range": "± 0.03529472480046652"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.923962498704592,
            "unit": "ns",
            "range": "± 0.34946079037872224"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.26448085407416,
            "unit": "ns",
            "range": "± 0.011458072059583501"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.33168637752533,
            "unit": "ns",
            "range": "± 0.14563291262801892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 204.3200157483419,
            "unit": "ns",
            "range": "± 2.6239631330340827"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.933628401408593,
            "unit": "ns",
            "range": "± 0.0026040432082203237"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.106102243065834,
            "unit": "ns",
            "range": "± 0.0017111649389119972"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.025206475208203,
            "unit": "ns",
            "range": "± 0.002303979822080678"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.924694592754046,
            "unit": "ns",
            "range": "± 0.14576501901507946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.525573785106341,
            "unit": "ns",
            "range": "± 0.004921000783059554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7200521379709244,
            "unit": "ns",
            "range": "± 0.002476707666232161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.885858873526256,
            "unit": "ns",
            "range": "± 0.09718954483417977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.903405333558718,
            "unit": "ns",
            "range": "± 0.0030721701648208193"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.924879133701324,
            "unit": "ns",
            "range": "± 0.27332471810807885"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 616.3467038472494,
            "unit": "ns",
            "range": "± 6.02069529842004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 75.3170296351115,
            "unit": "ns",
            "range": "± 0.4429825360833133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4837.242164611816,
            "unit": "ns",
            "range": "± 40.54497849742341"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 501.9726982116699,
            "unit": "ns",
            "range": "± 17.14245871808878"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47694.657552083336,
            "unit": "ns",
            "range": "± 283.24285960371105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.686652799447376,
            "unit": "ns",
            "range": "± 0.31116067176128714"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 76.0701683362325,
            "unit": "ns",
            "range": "± 0.41439282539346256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 43.48032559951147,
            "unit": "ns",
            "range": "± 0.30753056547649105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 228.57615860303244,
            "unit": "ns",
            "range": "± 2.4763368353970536"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 100.14358621835709,
            "unit": "ns",
            "range": "± 0.7510056826916285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 109.36276853084564,
            "unit": "ns",
            "range": "± 1.8666466323302906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 327.7060783704122,
            "unit": "ns",
            "range": "± 2.503649262810782"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 643.7719395955404,
            "unit": "ns",
            "range": "± 4.309593849850798"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 316.18606241544086,
            "unit": "ns",
            "range": "± 1.1301829260768304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2257.3594398498535,
            "unit": "ns",
            "range": "± 13.628641985469946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 867.3322534561157,
            "unit": "ns",
            "range": "± 2.211590522033836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 937.3418731689453,
            "unit": "ns",
            "range": "± 8.737531441685844"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5254.1848704020185,
            "unit": "ns",
            "range": "± 156.69424894921215"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 7052.749314626058,
            "unit": "ns",
            "range": "± 57.422091209689384"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3656.198397318522,
            "unit": "ns",
            "range": "± 32.50190780481358"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 32141.931630452473,
            "unit": "ns",
            "range": "± 242.71306387486163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 13004.179733276367,
            "unit": "ns",
            "range": "± 29.983875934344287"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7751.108322143555,
            "unit": "ns",
            "range": "± 80.74409334913128"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794310290626,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 34.988296608130135,
            "unit": "ns",
            "range": "± 0.7491550860489081"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1338.254409790039,
            "unit": "ns",
            "range": "± 50.585651085103414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 39.785301595926285,
            "unit": "ns",
            "range": "± 1.334379466100878"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1306.2377471923828,
            "unit": "ns",
            "range": "± 15.240705443855182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 42.17036245266596,
            "unit": "ns",
            "range": "± 1.7107936396533339"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 28.99668585260709,
            "unit": "ns",
            "range": "± 0.732613935397553"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 22.56536211570104,
            "unit": "ns",
            "range": "± 0.9202155793366974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 39.5194738705953,
            "unit": "ns",
            "range": "± 0.16400587040637707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 10.0663623213768,
            "unit": "ns",
            "range": "± 0.452716580112149"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 55.051334232091904,
            "unit": "ns",
            "range": "± 1.4674942515945135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 35.1409193277359,
            "unit": "ns",
            "range": "± 1.802900243189328"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 240.78385066986084,
            "unit": "ns",
            "range": "± 3.29448687192028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 338.9721196492513,
            "unit": "ns",
            "range": "± 28.701833844925858"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 10.221344808737436,
            "unit": "ns",
            "range": "± 0.1928751085381993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 363.73766136169434,
            "unit": "ns",
            "range": "± 14.778682562276003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 342.4432012240092,
            "unit": "ns",
            "range": "± 22.670845939081882"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4797.064470926921,
            "unit": "ns",
            "range": "± 254.22584062848244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4363.948471069336,
            "unit": "ns",
            "range": "± 293.86189143044146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 10.718309715390205,
            "unit": "ns",
            "range": "± 0.5402135328560349"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5337.7498779296875,
            "unit": "ns",
            "range": "± 126.71834315763573"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5444.249305725098,
            "unit": "ns",
            "range": "± 22.969544526027168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.08932301588356495,
            "unit": "ns",
            "range": "± 0.012772004504257497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.011072184269626936,
            "unit": "ns",
            "range": "± 0.010497240180234615"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.0040797752638657885,
            "unit": "ns",
            "range": "± 0.0034550129719149304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.4366867591937383,
            "unit": "ns",
            "range": "± 0.01307184044715513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 7.304131875435512,
            "unit": "ns",
            "range": "± 0.4020854928776469"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4691663363774616,
            "unit": "ns",
            "range": "± 0.010105648955859777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4610326550801593,
            "unit": "ns",
            "range": "± 0.01600186426015053"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.5790607624053956,
            "unit": "ns",
            "range": "± 0.006498438558694547"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5554295352300008,
            "unit": "ns",
            "range": "± 0.010007752326257233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.3889838372866312,
            "unit": "ns",
            "range": "± 0.007405494999440653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.0919916330973305,
            "unit": "ns",
            "range": "± 0.01493863386124381"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.4727053133646646,
            "unit": "ns",
            "range": "± 0.01623623734732529"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.5941172281901042,
            "unit": "ns",
            "range": "± 0.014393947109099222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 28.2145949502786,
            "unit": "ns",
            "range": "± 0.26129727735813335"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.3578837626775106,
            "unit": "ns",
            "range": "± 0.0019339083181832794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 20.49434272448222,
            "unit": "ns",
            "range": "± 0.4359810311519855"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5282018477121989,
            "unit": "ns",
            "range": "± 0.005312143787318479"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5415671971638997,
            "unit": "ns",
            "range": "± 0.0036276551277425605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.48443086846669514,
            "unit": "ns",
            "range": "± 0.0021174533609036005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.5982983395258586,
            "unit": "ns",
            "range": "± 0.01130399852595531"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6535276981989543,
            "unit": "ns",
            "range": "± 0.0006086921590711093"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.705792342623075,
            "unit": "ns",
            "range": "± 0.0028559602623759108"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 104.33143254121144,
            "unit": "ns",
            "range": "± 2.585781817912057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 700.4390700658163,
            "unit": "ns",
            "range": "± 4.318829791941356"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.233623618880907,
            "unit": "ns",
            "range": "± 0.06141299315110276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.9183981865644455,
            "unit": "ns",
            "range": "± 0.054065669333042445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.259791485965252,
            "unit": "ns",
            "range": "± 0.02656401289373001"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 20.084510013461113,
            "unit": "ns",
            "range": "± 0.17981706076510823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 83.40677364667256,
            "unit": "ns",
            "range": "± 1.1390555687105748"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.7708437455197176,
            "unit": "ns",
            "range": "± 0.0050395743203660425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.0016665297249954,
            "unit": "ns",
            "range": "± 0.09476046307043594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.14933199932177862,
            "unit": "ns",
            "range": "± 0.003569114910510307"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 7.968444575866063,
            "unit": "ns",
            "range": "± 0.2005456724345515"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.9945474378764629,
            "unit": "ns",
            "range": "± 0.0036071800953279072"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.163977261632681,
            "unit": "ns",
            "range": "± 0.022000764783600663"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 13.720542013645172,
            "unit": "ns",
            "range": "± 0.3444921309475891"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.1406448408961296,
            "unit": "ns",
            "range": "± 0.007708403763543073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 16.109002391497295,
            "unit": "ns",
            "range": "± 1.3218292344705989"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 287.595285097758,
            "unit": "ns",
            "range": "± 2.018958433827245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 36.63307795921961,
            "unit": "ns",
            "range": "± 0.2119134815919897"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2289.8524602254233,
            "unit": "ns",
            "range": "± 21.592958351312575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 290.51000531514484,
            "unit": "ns",
            "range": "± 18.71601690077926"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 23433.278645833332,
            "unit": "ns",
            "range": "± 715.6343306938115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 18.61845784385999,
            "unit": "ns",
            "range": "± 1.128684497817064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 41.141411105791725,
            "unit": "ns",
            "range": "± 0.2900567103468417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 24.08533177773158,
            "unit": "ns",
            "range": "± 0.44098886210946586"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 122.9972071647644,
            "unit": "ns",
            "range": "± 1.8357285235043945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 41.3185310959816,
            "unit": "ns",
            "range": "± 0.745952653825363"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 50.47897152105967,
            "unit": "ns",
            "range": "± 3.9272936403972727"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 208.1081972916921,
            "unit": "ns",
            "range": "± 4.886483339435083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 392.5244719187419,
            "unit": "ns",
            "range": "± 16.58574586571237"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 203.15413610140482,
            "unit": "ns",
            "range": "± 20.73010719943564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1358.6352812449138,
            "unit": "ns",
            "range": "± 42.197572613400574"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 289.0910089810689,
            "unit": "ns",
            "range": "± 3.5494133606690808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 308.973017056783,
            "unit": "ns",
            "range": "± 1.1942731209366955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3301.711741129557,
            "unit": "ns",
            "range": "± 94.93044592346823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 3883.5624364217124,
            "unit": "ns",
            "range": "± 85.21953055292288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2676.8405125935874,
            "unit": "ns",
            "range": "± 102.2506818827239"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19059.121744791668,
            "unit": "ns",
            "range": "± 445.1958413241087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 4299.228636423747,
            "unit": "ns",
            "range": "± 136.94823898541534"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 3915.8162841796875,
            "unit": "ns",
            "range": "± 264.7892256100939"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794395910773,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 51.75930597384771,
            "unit": "ns",
            "range": "± 0.06357370754703588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1572.8085530598958,
            "unit": "ns",
            "range": "± 108.22353148165331"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 51.90191829204559,
            "unit": "ns",
            "range": "± 0.04692285318162148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1620.021218617757,
            "unit": "ns",
            "range": "± 7.753453224759593"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 60.83840864896774,
            "unit": "ns",
            "range": "± 0.39043282433816384"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 46.11617467800776,
            "unit": "ns",
            "range": "± 0.14461826407412637"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.217550198237102,
            "unit": "ns",
            "range": "± 0.08616739259036989"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 53.24952537814776,
            "unit": "ns",
            "range": "± 0.19970032137658825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.01525828242302,
            "unit": "ns",
            "range": "± 0.4112746405562942"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 66.49558401107788,
            "unit": "ns",
            "range": "± 0.36298392201279306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 39.29688451687495,
            "unit": "ns",
            "range": "± 0.0713303818525009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 278.3356312910716,
            "unit": "ns",
            "range": "± 0.7712321800643265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 398.81000598271686,
            "unit": "ns",
            "range": "± 1.6732519465659372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 14.200085918108622,
            "unit": "ns",
            "range": "± 0.1014582223551126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 459.61440563201904,
            "unit": "ns",
            "range": "± 2.2196359722119094"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 433.76037549972534,
            "unit": "ns",
            "range": "± 1.0609062633525352"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4425.934290568034,
            "unit": "ns",
            "range": "± 212.65810079787488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5410.213620503743,
            "unit": "ns",
            "range": "± 43.798309060098326"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 14.217220902442932,
            "unit": "ns",
            "range": "± 0.1455562198959775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6066.785092671712,
            "unit": "ns",
            "range": "± 45.35794467594952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5603.303049723308,
            "unit": "ns",
            "range": "± 15.025787115710243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.5013158619403839,
            "unit": "ns",
            "range": "± 0.006060167578649417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.40414364201327163,
            "unit": "ns",
            "range": "± 0.030709642128000234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.4168022498488426,
            "unit": "ns",
            "range": "± 0.005440773277980214"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9078498122592767,
            "unit": "ns",
            "range": "± 0.012652025649838448"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.867479786276817,
            "unit": "ns",
            "range": "± 0.032182915246798185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.206612424214681,
            "unit": "ns",
            "range": "± 0.0016773457612259354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.924085865020752,
            "unit": "ns",
            "range": "± 0.009050866458695302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4673501027425133,
            "unit": "ns",
            "range": "± 0.006711266210909066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7867211176554362,
            "unit": "ns",
            "range": "± 0.00029867466975808885"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5542105795542399,
            "unit": "ns",
            "range": "± 0.005594174405464791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.588601526260376,
            "unit": "ns",
            "range": "± 0.0062943526851439915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.357307590484619,
            "unit": "ns",
            "range": "± 0.0013229681077193383"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4783781878153484,
            "unit": "ns",
            "range": "± 0.01445925084600162"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.3189962208271,
            "unit": "ns",
            "range": "± 0.018751669592254692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5529363514582316,
            "unit": "ns",
            "range": "± 0.0033464097520165873"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.44574071963628,
            "unit": "ns",
            "range": "± 0.3715414835974105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7369191090265911,
            "unit": "ns",
            "range": "± 0.0012392963584965386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7364463100433349,
            "unit": "ns",
            "range": "± 0.0009846032234998431"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.7783182744979859,
            "unit": "ns",
            "range": "± 0.00718730979244543"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.829412329673767,
            "unit": "ns",
            "range": "± 0.0006618643963345782"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6939337501525878,
            "unit": "ns",
            "range": "± 0.003274799834296603"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.035539408524832,
            "unit": "ns",
            "range": "± 0.03032282853835597"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 152.64582586288452,
            "unit": "ns",
            "range": "± 1.156587026679927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 723.9105084737142,
            "unit": "ns",
            "range": "± 1.8448494734696372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.62376720706622,
            "unit": "ns",
            "range": "± 0.07387846721667168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.606435418128967,
            "unit": "ns",
            "range": "± 0.0473057571657487"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.13268598417441,
            "unit": "ns",
            "range": "± 0.004341793147996975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 24.87741333246231,
            "unit": "ns",
            "range": "± 0.09276445692551852"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 124.96023511886597,
            "unit": "ns",
            "range": "± 0.09622708908007328"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.468909313281377,
            "unit": "ns",
            "range": "± 0.03153341507370315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.6218987566729386,
            "unit": "ns",
            "range": "± 0.022968202805725892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7422140017151833,
            "unit": "ns",
            "range": "± 0.00024220968848339552"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.320924227436384,
            "unit": "ns",
            "range": "± 0.06500687253907271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0944707406063876,
            "unit": "ns",
            "range": "± 0.015134184495311412"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.4431980277101197,
            "unit": "ns",
            "range": "± 0.026323895593027113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.19297311703364,
            "unit": "ns",
            "range": "± 0.4435856944878353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.0016970882813137,
            "unit": "ns",
            "range": "± 0.09580234247691806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 20.396798342466354,
            "unit": "ns",
            "range": "± 0.18718745804383544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 416.74161863327026,
            "unit": "ns",
            "range": "± 2.0197401219482907"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 52.27140927314758,
            "unit": "ns",
            "range": "± 1.070963640559095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3332.700527191162,
            "unit": "ns",
            "range": "± 14.42576628262064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 348.6064642270406,
            "unit": "ns",
            "range": "± 7.27737527459271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 29808.863408406574,
            "unit": "ns",
            "range": "± 25.856918048256667"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 29.382103542486828,
            "unit": "ns",
            "range": "± 0.21396958278563724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 60.44271902243296,
            "unit": "ns",
            "range": "± 0.09186677722337702"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 32.975686897834144,
            "unit": "ns",
            "range": "± 0.618341570465514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 181.91740306218466,
            "unit": "ns",
            "range": "± 1.9405490604119824"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 62.34879938761393,
            "unit": "ns",
            "range": "± 0.07975341323035971"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 64.59494187434514,
            "unit": "ns",
            "range": "± 0.0024950464699414992"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 260.29502566655475,
            "unit": "ns",
            "range": "± 1.741870945760992"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 495.3188645044963,
            "unit": "ns",
            "range": "± 2.338060024553589"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 234.0790191491445,
            "unit": "ns",
            "range": "± 0.6661505512436151"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1810.7561779022217,
            "unit": "ns",
            "range": "± 23.803189946730054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 391.2912503878276,
            "unit": "ns",
            "range": "± 2.078344544234417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 408.1107711791992,
            "unit": "ns",
            "range": "± 1.4929047258910737"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4069.7873026529946,
            "unit": "ns",
            "range": "± 18.85143329877101"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5862.011772155762,
            "unit": "ns",
            "range": "± 35.577950389416245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2962.0054105122886,
            "unit": "ns",
            "range": "± 20.542677713608956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 27643.313298543293,
            "unit": "ns",
            "range": "± 1421.8637576708463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5605.16687520345,
            "unit": "ns",
            "range": "± 16.13166012828767"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6237.708676656087,
            "unit": "ns",
            "range": "± 23.703620729412254"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794483392118,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 57.03986303011576,
            "unit": "ns",
            "range": "± 0.35548653781854517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1902.9056193033855,
            "unit": "ns",
            "range": "± 74.56289494054282"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 60.45079851150513,
            "unit": "ns",
            "range": "± 0.6392511496784292"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2040.867509206136,
            "unit": "ns",
            "range": "± 28.54049871665024"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 86.30727597077687,
            "unit": "ns",
            "range": "± 0.7202911925104786"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 54.93857981761297,
            "unit": "ns",
            "range": "± 0.334937846334532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.012598395347595,
            "unit": "ns",
            "range": "± 0.09302374433791283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 70.48885587851207,
            "unit": "ns",
            "range": "± 0.5825189096718955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.28791148463885,
            "unit": "ns",
            "range": "± 0.12601952782656797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 87.4773308634758,
            "unit": "ns",
            "range": "± 0.4605625520757564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 54.13993491729101,
            "unit": "ns",
            "range": "± 0.19039977593459537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 379.0030900637309,
            "unit": "ns",
            "range": "± 0.8380340118799396"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 668.1505533854166,
            "unit": "ns",
            "range": "± 3.559121095582733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.157968451579412,
            "unit": "ns",
            "range": "± 0.04394504121647083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 581.1035114924113,
            "unit": "ns",
            "range": "± 3.430661879229238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 520.0780045191447,
            "unit": "ns",
            "range": "± 4.969248205764517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5297.014737447103,
            "unit": "ns",
            "range": "± 39.59327582057144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13553.191223144531,
            "unit": "ns",
            "range": "± 77.07000284425627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.761842250823975,
            "unit": "ns",
            "range": "± 0.24554865453564947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7306.86592356364,
            "unit": "ns",
            "range": "± 9.419487934448476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7080.015398661296,
            "unit": "ns",
            "range": "± 42.87420607000584"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8991411166886488,
            "unit": "ns",
            "range": "± 0.005773038193968922"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.682497094074885,
            "unit": "ns",
            "range": "± 0.0075491475200549244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3711984430750211,
            "unit": "ns",
            "range": "± 0.021194377806637705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.233971121410529,
            "unit": "ns",
            "range": "± 0.025737507212746896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.396600981553396,
            "unit": "ns",
            "range": "± 0.131421708342512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6145262819925947,
            "unit": "ns",
            "range": "± 0.0019754047065401624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.496938337961833,
            "unit": "ns",
            "range": "± 0.003142962341966784"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8613341051737464,
            "unit": "ns",
            "range": "± 0.023265901490093603"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9400276482899983,
            "unit": "ns",
            "range": "± 0.00045190058271245764"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6276159207026164,
            "unit": "ns",
            "range": "± 0.0003695611402927743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8048549245198569,
            "unit": "ns",
            "range": "± 0.001322218765116415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3089935328165687,
            "unit": "ns",
            "range": "± 0.012294174643036355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8573912353515625,
            "unit": "ns",
            "range": "± 0.017527240404374433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 51.594890693823494,
            "unit": "ns",
            "range": "± 0.07962682018482482"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6308951822916667,
            "unit": "ns",
            "range": "± 0.0035200109084431246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.623864591121674,
            "unit": "ns",
            "range": "± 0.1417643436077121"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9408883272806804,
            "unit": "ns",
            "range": "± 0.000782534153774986"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9430425621668498,
            "unit": "ns",
            "range": "± 0.0038331196661101205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 1.0113471202850342,
            "unit": "ns",
            "range": "± 0.008645390216937053"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9495628337860108,
            "unit": "ns",
            "range": "± 0.007380642608266286"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9498117138544718,
            "unit": "ns",
            "range": "± 0.013819534490247275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.22304113705953,
            "unit": "ns",
            "range": "± 0.02284886696041981"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 183.36759114265442,
            "unit": "ns",
            "range": "± 1.8518929665398223"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 863.933136622111,
            "unit": "ns",
            "range": "± 3.0901071717842057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.9989948173364,
            "unit": "ns",
            "range": "± 0.1789273403366831"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.799942150712013,
            "unit": "ns",
            "range": "± 0.10013157696968326"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.322648187478384,
            "unit": "ns",
            "range": "± 0.08809149884491894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 34.815994799137115,
            "unit": "ns",
            "range": "± 0.19804181053591022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.7112488746643,
            "unit": "ns",
            "range": "± 0.036447199227226036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9737262465059757,
            "unit": "ns",
            "range": "± 0.0029618194507034846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.120352347691854,
            "unit": "ns",
            "range": "± 0.030712783146281362"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0424759301046531,
            "unit": "ns",
            "range": "± 0.019635750249433162"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.043559874097506,
            "unit": "ns",
            "range": "± 0.047179406499240434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.562001700202624,
            "unit": "ns",
            "range": "± 0.036897046784520944"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.089621009926001,
            "unit": "ns",
            "range": "± 0.018236744596345562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.15024843811989,
            "unit": "ns",
            "range": "± 0.04138496510336006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.919308915734291,
            "unit": "ns",
            "range": "± 0.0026729483703203955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 26.824946800867718,
            "unit": "ns",
            "range": "± 0.2398385399695009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 574.4199345906576,
            "unit": "ns",
            "range": "± 1.0218806884797453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 66.17611543337505,
            "unit": "ns",
            "range": "± 0.5964320498362367"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4829.872281392415,
            "unit": "ns",
            "range": "± 46.99605158704351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 444.03373368581134,
            "unit": "ns",
            "range": "± 7.558252482690929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45765.664611816406,
            "unit": "ns",
            "range": "± 298.6239445233078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.183841695388157,
            "unit": "ns",
            "range": "± 0.05325325081099768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 74.83408772945404,
            "unit": "ns",
            "range": "± 0.20395418380683025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 42.249364932378136,
            "unit": "ns",
            "range": "± 0.8464836222928263"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 215.0324048201243,
            "unit": "ns",
            "range": "± 0.3578561155642132"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 97.08837314446767,
            "unit": "ns",
            "range": "± 0.5946074555588327"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 102.68897630771,
            "unit": "ns",
            "range": "± 0.7898457240163465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 319.07851298650104,
            "unit": "ns",
            "range": "± 1.998450337993135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 625.5412238438925,
            "unit": "ns",
            "range": "± 0.6265860338906226"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 301.9016760190328,
            "unit": "ns",
            "range": "± 2.1446678935788257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2200.3447291056314,
            "unit": "ns",
            "range": "± 10.216407283374291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 852.5310039520264,
            "unit": "ns",
            "range": "± 7.445105315022502"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 930.6503356297811,
            "unit": "ns",
            "range": "± 7.447042165547957"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4971.278048197429,
            "unit": "ns",
            "range": "± 48.50476179172482"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6818.771926879883,
            "unit": "ns",
            "range": "± 139.700202902039"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 4145.59391784668,
            "unit": "ns",
            "range": "± 11.980388143619711"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 31953.78076171875,
            "unit": "ns",
            "range": "± 231.8103619720385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12096.65668741862,
            "unit": "ns",
            "range": "± 192.78780701298544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7256.415400187175,
            "unit": "ns",
            "range": "± 39.952110691738575"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794568798023,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 58.13295189539591,
            "unit": "ns",
            "range": "± 0.2964423396255812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1906.2202173868816,
            "unit": "ns",
            "range": "± 56.359110755541096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 61.49937395254771,
            "unit": "ns",
            "range": "± 0.6217944286755512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1943.6210657755535,
            "unit": "ns",
            "range": "± 77.73286139134152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 83.8994928797086,
            "unit": "ns",
            "range": "± 1.1607973420824629"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 55.878589510917664,
            "unit": "ns",
            "range": "± 0.6711060507313393"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 37.68560083707174,
            "unit": "ns",
            "range": "± 0.4068041806102809"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 71.12771791219711,
            "unit": "ns",
            "range": "± 0.565342455730083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.889074484507242,
            "unit": "ns",
            "range": "± 0.19964373008934122"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 86.70858774582545,
            "unit": "ns",
            "range": "± 1.1496139002657655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 49.24666374921799,
            "unit": "ns",
            "range": "± 0.22558009582683522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 384.6739155451457,
            "unit": "ns",
            "range": "± 4.327011074260665"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 678.0521087646484,
            "unit": "ns",
            "range": "± 1.3591877673580164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 15.707763393719992,
            "unit": "ns",
            "range": "± 0.1074118290239836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 591.2123769124349,
            "unit": "ns",
            "range": "± 2.426466530199759"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 640.4592342376709,
            "unit": "ns",
            "range": "± 1.4956882656582264"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5376.607231140137,
            "unit": "ns",
            "range": "± 47.86648111728319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13610.178756713867,
            "unit": "ns",
            "range": "± 70.63894189248845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.521246552467346,
            "unit": "ns",
            "range": "± 0.13171106658122386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7430.646947224935,
            "unit": "ns",
            "range": "± 28.315891123380574"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7107.073267618815,
            "unit": "ns",
            "range": "± 54.908486984381575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8924422326187292,
            "unit": "ns",
            "range": "± 0.0031809333048612638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6796671319752932,
            "unit": "ns",
            "range": "± 0.00579595188996588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35855506857236225,
            "unit": "ns",
            "range": "± 0.017520663484002563"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2251889208952587,
            "unit": "ns",
            "range": "± 0.012066015065637566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.87251728773117,
            "unit": "ns",
            "range": "± 0.16901919929074039"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6237623812357587,
            "unit": "ns",
            "range": "± 0.010740953009616394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5016579818725586,
            "unit": "ns",
            "range": "± 0.010151552614115527"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8404003156026207,
            "unit": "ns",
            "range": "± 0.0036664045834927583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9406938953399658,
            "unit": "ns",
            "range": "± 0.0011794368706475095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6317917575836182,
            "unit": "ns",
            "range": "± 0.004204528429939273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.7989487794240315,
            "unit": "ns",
            "range": "± 0.0007786256357727598"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3524808209737142,
            "unit": "ns",
            "range": "± 0.07300168742781411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8700787404378256,
            "unit": "ns",
            "range": "± 0.017111614939418304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 53.02257704734802,
            "unit": "ns",
            "range": "± 0.4030611010349513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6338446140289307,
            "unit": "ns",
            "range": "± 0.005240513780845414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.5766084988912,
            "unit": "ns",
            "range": "± 0.27929660077072954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9401810992558796,
            "unit": "ns",
            "range": "± 0.0017868387162004254"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9409741621017457,
            "unit": "ns",
            "range": "± 0.0004986541275098592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.95637473487854,
            "unit": "ns",
            "range": "± 0.016701093608311252"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.945657875061035,
            "unit": "ns",
            "range": "± 0.004059700587764228"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9436242300669352,
            "unit": "ns",
            "range": "± 0.0024306072056433444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.414850324392319,
            "unit": "ns",
            "range": "± 0.06735062309968994"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 183.6056138674418,
            "unit": "ns",
            "range": "± 0.252943256346984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 875.7002499898275,
            "unit": "ns",
            "range": "± 7.964382845839101"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.348934958378475,
            "unit": "ns",
            "range": "± 0.10078862110834085"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 13.415839900573095,
            "unit": "ns",
            "range": "± 0.14857836400955177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.33712163567543,
            "unit": "ns",
            "range": "± 0.05534052002564359"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 36.03134300311407,
            "unit": "ns",
            "range": "± 0.03243314867338792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.310187180837,
            "unit": "ns",
            "range": "± 0.6182935677680629"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9309546152750652,
            "unit": "ns",
            "range": "± 0.0016376213247839945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.10253386447827,
            "unit": "ns",
            "range": "± 0.0032455280810701997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.032237968718012,
            "unit": "ns",
            "range": "± 0.016858585792992563"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.350716019670168,
            "unit": "ns",
            "range": "± 0.08445448833635032"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.547081877787908,
            "unit": "ns",
            "range": "± 0.0032319304204063383"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7575342481335006,
            "unit": "ns",
            "range": "± 0.0013275382076189102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.763577967882156,
            "unit": "ns",
            "range": "± 0.49500220301013687"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9678316016991935,
            "unit": "ns",
            "range": "± 0.03464829318781612"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.07862577835719,
            "unit": "ns",
            "range": "± 0.057033752628290996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 589.9419072469076,
            "unit": "ns",
            "range": "± 1.9214889613048929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 68.74268078804016,
            "unit": "ns",
            "range": "± 0.31156879001136367"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4930.247138977051,
            "unit": "ns",
            "range": "± 26.50961912331567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 453.3171130816142,
            "unit": "ns",
            "range": "± 4.3166367800234715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47387.30112711588,
            "unit": "ns",
            "range": "± 565.6196626910138"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.67826247215271,
            "unit": "ns",
            "range": "± 0.34077662986990315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 75.85535097122192,
            "unit": "ns",
            "range": "± 0.34209093765213466"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 42.15794778863589,
            "unit": "ns",
            "range": "± 0.06163375973438983"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 219.2635393937429,
            "unit": "ns",
            "range": "± 1.8271430145769554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 98.38809682925542,
            "unit": "ns",
            "range": "± 0.519928658048659"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 103.79190925757091,
            "unit": "ns",
            "range": "± 0.5409145788397627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 321.22313928604126,
            "unit": "ns",
            "range": "± 1.6592767586464454"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 636.7711362838745,
            "unit": "ns",
            "range": "± 5.28339049303583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 304.96038722991943,
            "unit": "ns",
            "range": "± 2.473880446836344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2227.2958501180015,
            "unit": "ns",
            "range": "± 7.837451003054735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 854.5333490371704,
            "unit": "ns",
            "range": "± 4.142566117531646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 877.2631953557333,
            "unit": "ns",
            "range": "± 3.402746831869008"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5005.023544311523,
            "unit": "ns",
            "range": "± 31.30564804515188"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8128.015553792317,
            "unit": "ns",
            "range": "± 89.43163197912038"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 4184.44596862793,
            "unit": "ns",
            "range": "± 18.247684553461234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 32236.239908854168,
            "unit": "ns",
            "range": "± 266.3587495870416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12543.565404256186,
            "unit": "ns",
            "range": "± 42.863447919196055"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7538.107096354167,
            "unit": "ns",
            "range": "± 167.06601428551787"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "ab7a655339db332a92bcacf1da8cc3cee2cd4f50",
          "message": "docs: point PackageReleaseNotes at CHANGELOG without a version\n\nCo-authored-by: Cursor <cursoragent@cursor.com>",
          "timestamp": "2026-11-03T06:18:11Z",
          "url": "https://github.com/sandlada/RopSharp/commit/ab7a655339db332a92bcacf1da8cc3cee2cd4f50"
        },
        "date": 1794653181718,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 59.198558727900185,
            "unit": "ns",
            "range": "± 0.8368289931626797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2048.703987121582,
            "unit": "ns",
            "range": "± 77.58869065316205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 62.72670531272888,
            "unit": "ns",
            "range": "± 0.6613182191362917"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2147.752389272054,
            "unit": "ns",
            "range": "± 81.08209374908353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 81.71916751066844,
            "unit": "ns",
            "range": "± 0.7153988997642442"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.90873038768768,
            "unit": "ns",
            "range": "± 0.4064914386636133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 37.78848272562027,
            "unit": "ns",
            "range": "± 1.6915016396787312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 71.99006245533626,
            "unit": "ns",
            "range": "± 0.34015851668274016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.307733565568924,
            "unit": "ns",
            "range": "± 0.0764295532045608"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 88.82960492372513,
            "unit": "ns",
            "range": "± 0.14315734460850427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 49.819329579671226,
            "unit": "ns",
            "range": "± 0.5518239192011484"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 385.62277094523114,
            "unit": "ns",
            "range": "± 2.8663806882989613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 701.5053189595541,
            "unit": "ns",
            "range": "± 6.681403935823336"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 16.220424125591915,
            "unit": "ns",
            "range": "± 0.19189054617683068"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 600.9363301595052,
            "unit": "ns",
            "range": "± 2.6936328994183003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 518.7688976923624,
            "unit": "ns",
            "range": "± 0.7100989848106777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5384.418357849121,
            "unit": "ns",
            "range": "± 41.91021419760156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 13456.756159464518,
            "unit": "ns",
            "range": "± 484.4618443766128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 15.54428963859876,
            "unit": "ns",
            "range": "± 0.19608188717767847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7468.736048380534,
            "unit": "ns",
            "range": "± 91.1914057437468"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7188.585110982259,
            "unit": "ns",
            "range": "± 82.34187295786934"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.9174820159872373,
            "unit": "ns",
            "range": "± 0.02506509812714604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.4163109933336575,
            "unit": "ns",
            "range": "± 0.011903046305496915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.34944435954093933,
            "unit": "ns",
            "range": "± 0.001676607889961766"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2191323538621266,
            "unit": "ns",
            "range": "± 0.011817483009064515"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.735737293958664,
            "unit": "ns",
            "range": "± 0.11568306406768682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6221849377950033,
            "unit": "ns",
            "range": "± 0.008985836574090163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.496091037750244,
            "unit": "ns",
            "range": "± 0.0020354424332496004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8585586547851562,
            "unit": "ns",
            "range": "± 0.01902120881055436"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9464409720102945,
            "unit": "ns",
            "range": "± 0.0022189303067404104"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6285228344599406,
            "unit": "ns",
            "range": "± 0.0003708774130183129"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8075245234171549,
            "unit": "ns",
            "range": "± 0.008369491952544916"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.307356836954753,
            "unit": "ns",
            "range": "± 0.0014337111146401425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8637377713521324,
            "unit": "ns",
            "range": "± 0.021875805512104073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 52.41895288228989,
            "unit": "ns",
            "range": "± 0.09219330055773954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 8.105293818155923,
            "unit": "ns",
            "range": "± 0.028331163891990547"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.577531933784485,
            "unit": "ns",
            "range": "± 0.416013203386928"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9437097082138061,
            "unit": "ns",
            "range": "± 0.00272726835003839"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9411957467397055,
            "unit": "ns",
            "range": "± 0.001514180535982671"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.9561039263407389,
            "unit": "ns",
            "range": "± 0.010775844404684333"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9464319826761881,
            "unit": "ns",
            "range": "± 0.006288040154650529"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9429568497339885,
            "unit": "ns",
            "range": "± 0.001483656127108057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.241687923669815,
            "unit": "ns",
            "range": "± 0.10629746062234932"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 185.8153703212738,
            "unit": "ns",
            "range": "± 1.4544351330197447"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 878.5332384109497,
            "unit": "ns",
            "range": "± 5.31512028463676"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.98307650287946,
            "unit": "ns",
            "range": "± 0.023007436149618046"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 13.114864349365234,
            "unit": "ns",
            "range": "± 0.2965403207487561"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.312878608703613,
            "unit": "ns",
            "range": "± 0.06617429088628808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.356196681658425,
            "unit": "ns",
            "range": "± 0.18007037500098363"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.62667846679688,
            "unit": "ns",
            "range": "± 0.5245070550519513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9412369305888812,
            "unit": "ns",
            "range": "± 0.016278196424092433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.110393665730953,
            "unit": "ns",
            "range": "± 0.008494925272559998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0246325843036175,
            "unit": "ns",
            "range": "± 0.0020486266254985965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.457391073306402,
            "unit": "ns",
            "range": "± 0.18631993769524507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.513263506193956,
            "unit": "ns",
            "range": "± 0.00455185049629112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7198888485630355,
            "unit": "ns",
            "range": "± 0.010229021111512302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.848965028921764,
            "unit": "ns",
            "range": "± 0.16169476395165416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9205252379179,
            "unit": "ns",
            "range": "± 0.0062593981671501975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.88066091140111,
            "unit": "ns",
            "range": "± 0.5382226998939506"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 590.8785371780396,
            "unit": "ns",
            "range": "± 6.209630946267845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 70.42213918765385,
            "unit": "ns",
            "range": "± 0.9813438916169964"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4631.143277486165,
            "unit": "ns",
            "range": "± 40.952375444332446"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 459.72691774368286,
            "unit": "ns",
            "range": "± 7.990584051254019"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 46105.67409261068,
            "unit": "ns",
            "range": "± 142.77545936207426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.84759486714999,
            "unit": "ns",
            "range": "± 0.08325766599529426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 76.13023720184962,
            "unit": "ns",
            "range": "± 0.13254838730749938"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 42.44095387061437,
            "unit": "ns",
            "range": "± 0.20335685726322394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 217.55472898483276,
            "unit": "ns",
            "range": "± 1.8514599306095176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 97.19926915566127,
            "unit": "ns",
            "range": "± 0.5448328453367974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 105.1008455355962,
            "unit": "ns",
            "range": "± 0.7651644734161736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 334.0953516960144,
            "unit": "ns",
            "range": "± 4.99512006195249"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 732.4573669433594,
            "unit": "ns",
            "range": "± 6.175447564221639"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 309.8982605934143,
            "unit": "ns",
            "range": "± 1.8226092433053371"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 2231.123737335205,
            "unit": "ns",
            "range": "± 34.20421934459179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 836.5163536071777,
            "unit": "ns",
            "range": "± 3.2715220353192973"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 957.9902041753134,
            "unit": "ns",
            "range": "± 10.750245266207296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5073.573280334473,
            "unit": "ns",
            "range": "± 6.378582628861267"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 8227.798919677734,
            "unit": "ns",
            "range": "± 89.4632303599112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 4280.581886291504,
            "unit": "ns",
            "range": "± 46.03774523615365"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 32347.988423665363,
            "unit": "ns",
            "range": "± 290.5609918378581"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 12810.44086710612,
            "unit": "ns",
            "range": "± 86.38897920902251"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7601.793251037598,
            "unit": "ns",
            "range": "± 205.2657157373557"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1794741371920,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 60.08345719178518,
            "unit": "ns",
            "range": "± 0.613702679964357"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1926.3606058756511,
            "unit": "ns",
            "range": "± 47.911764449410825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 65.94896719853084,
            "unit": "ns",
            "range": "± 0.13135442928889243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2017.208646138509,
            "unit": "ns",
            "range": "± 43.41178573931065"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 75.49800211191177,
            "unit": "ns",
            "range": "± 0.6156687004569463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.13578542073568,
            "unit": "ns",
            "range": "± 1.1640397414360815"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.925882478555046,
            "unit": "ns",
            "range": "± 0.3874910655611591"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 37.620714823404946,
            "unit": "ns",
            "range": "± 0.7014824178109781"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.834218015273413,
            "unit": "ns",
            "range": "± 0.5078089276652551"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 57.511028826236725,
            "unit": "ns",
            "range": "± 0.3338642987902445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.98555680116018,
            "unit": "ns",
            "range": "± 0.7738157469640221"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 400.32539892196655,
            "unit": "ns",
            "range": "± 5.162966117398674"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 390.4190831184387,
            "unit": "ns",
            "range": "± 2.016512697671313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 47.329712788263954,
            "unit": "ns",
            "range": "± 0.9451164395996704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 458.5543751716614,
            "unit": "ns",
            "range": "± 1.7085086494841302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 539.7029609680176,
            "unit": "ns",
            "range": "± 1.719376099058429"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5394.714241027832,
            "unit": "ns",
            "range": "± 10.849253458886395"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5880.767636617024,
            "unit": "ns",
            "range": "± 118.33211765166618"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 519.8119449615479,
            "unit": "ns",
            "range": "± 36.20193428309114"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6847.912788391113,
            "unit": "ns",
            "range": "± 87.18675115665485"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7272.496490478516,
            "unit": "ns",
            "range": "± 37.32262685294309"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.9150808503230413,
            "unit": "ns",
            "range": "± 0.0330695979646136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1630112280448277,
            "unit": "ns",
            "range": "± 0.0020814003830429127"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35575447604060173,
            "unit": "ns",
            "range": "± 0.0052122477229617015"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2179629405339558,
            "unit": "ns",
            "range": "± 0.015332918164861958"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.12806250154972,
            "unit": "ns",
            "range": "± 0.20905566831926067"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6133273315429686,
            "unit": "ns",
            "range": "± 0.002883152478122279"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5211748174031574,
            "unit": "ns",
            "range": "± 0.02436198332464114"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8403739585876466,
            "unit": "ns",
            "range": "± 0.007412269551561016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9547058378855388,
            "unit": "ns",
            "range": "± 0.01008849253667613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6278820107777913,
            "unit": "ns",
            "range": "± 0.0006384964721824271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.799354284922282,
            "unit": "ns",
            "range": "± 0.0020368214364874914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3214276250203447,
            "unit": "ns",
            "range": "± 0.018076479939108103"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.837861075083415,
            "unit": "ns",
            "range": "± 0.0008179294531940006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 55.186930219332375,
            "unit": "ns",
            "range": "± 0.71157446609174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6288680448532105,
            "unit": "ns",
            "range": "± 0.0007221657214638718"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.7893781264623,
            "unit": "ns",
            "range": "± 0.3292686187417683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9444818665186564,
            "unit": "ns",
            "range": "± 0.004522092961717465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9448289337158203,
            "unit": "ns",
            "range": "± 0.005410109592363708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6343530066808064,
            "unit": "ns",
            "range": "± 0.004364961630336003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9457916316986084,
            "unit": "ns",
            "range": "± 0.004382242274985241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9443450342814127,
            "unit": "ns",
            "range": "± 0.0057079783946888"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.28142018119494,
            "unit": "ns",
            "range": "± 0.16760653332724793"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 190.1126963297526,
            "unit": "ns",
            "range": "± 3.845402512916412"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 872.4299542109171,
            "unit": "ns",
            "range": "± 17.11181398526316"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.939909666776657,
            "unit": "ns",
            "range": "± 0.011281053078097628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.774457216262817,
            "unit": "ns",
            "range": "± 0.11168856643694627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.283674458662668,
            "unit": "ns",
            "range": "± 0.01779961585149217"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 34.95840229590734,
            "unit": "ns",
            "range": "± 0.23748419053860376"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.0469929377238,
            "unit": "ns",
            "range": "± 0.07939631769793806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9215213855107625,
            "unit": "ns",
            "range": "± 0.0021171214615291886"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1070938234527907,
            "unit": "ns",
            "range": "± 0.0032088430725286158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0204522758722305,
            "unit": "ns",
            "range": "± 0.001992353595754325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.821477830410004,
            "unit": "ns",
            "range": "± 0.26390560946190567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.567430151005586,
            "unit": "ns",
            "range": "± 0.03313410956026594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7713685954610505,
            "unit": "ns",
            "range": "± 0.0469443023404216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.33151300748189,
            "unit": "ns",
            "range": "± 0.32761712001145715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9566864843169847,
            "unit": "ns",
            "range": "± 0.0325787820166688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.56038310130437,
            "unit": "ns",
            "range": "± 0.8283519428244045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 635.4315958023071,
            "unit": "ns",
            "range": "± 18.484160781315136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 73.80357752243678,
            "unit": "ns",
            "range": "± 1.875087346011148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5186.05172475179,
            "unit": "ns",
            "range": "± 103.93030769732306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 491.90504264831543,
            "unit": "ns",
            "range": "± 16.809307484175676"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 46270.63920084635,
            "unit": "ns",
            "range": "± 723.7052601643325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 32.06014875570933,
            "unit": "ns",
            "range": "± 0.970592573482639"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 47.70623591542244,
            "unit": "ns",
            "range": "± 0.9233116963493142"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.16576099395752,
            "unit": "ns",
            "range": "± 0.0312247768974595"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 172.58462166786194,
            "unit": "ns",
            "range": "± 5.45503362878624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 70.95439545313518,
            "unit": "ns",
            "range": "± 0.9672094693208346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 111.04876275857289,
            "unit": "ns",
            "range": "± 0.8456123426035651"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 347.06684970855713,
            "unit": "ns",
            "range": "± 5.073247802997628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 506.77707926432294,
            "unit": "ns",
            "range": "± 3.1935620413314734"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 263.618102868398,
            "unit": "ns",
            "range": "± 0.44717314840649003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1474.4772911071777,
            "unit": "ns",
            "range": "± 33.68618970573173"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 446.0473229090373,
            "unit": "ns",
            "range": "± 4.6249937698036705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 960.2134170532227,
            "unit": "ns",
            "range": "± 21.06853174086361"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5199.4466069539385,
            "unit": "ns",
            "range": "± 126.1874409368735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6014.724662780762,
            "unit": "ns",
            "range": "± 34.84108762773598"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3308.9162724812827,
            "unit": "ns",
            "range": "± 44.483940601341814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19612.105555216473,
            "unit": "ns",
            "range": "± 156.14574903562124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5963.965797424316,
            "unit": "ns",
            "range": "± 41.03201469496847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7684.0583089192705,
            "unit": "ns",
            "range": "± 172.99900156695242"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1794829499934,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 60.05477114518484,
            "unit": "ns",
            "range": "± 0.299535871408629"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1973.6372934977214,
            "unit": "ns",
            "range": "± 46.54651632827535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 64.9084331591924,
            "unit": "ns",
            "range": "± 1.8472854252763276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2149.2278048197427,
            "unit": "ns",
            "range": "± 78.77730393166121"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 79.68237932523091,
            "unit": "ns",
            "range": "± 3.45777260243785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.037344336509705,
            "unit": "ns",
            "range": "± 1.127344577975713"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 37.615324318408966,
            "unit": "ns",
            "range": "± 0.537980498938507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 38.52955142656962,
            "unit": "ns",
            "range": "± 0.8131545467048537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.36765804886818,
            "unit": "ns",
            "range": "± 0.14023393295340364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 58.49117696285248,
            "unit": "ns",
            "range": "± 1.1698594465763512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.313211500644684,
            "unit": "ns",
            "range": "± 0.17495412399681085"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 399.3029256661733,
            "unit": "ns",
            "range": "± 6.321495284837694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 406.08624569574994,
            "unit": "ns",
            "range": "± 5.028919183360836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 44.76637275020281,
            "unit": "ns",
            "range": "± 0.22366082651744446"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 455.57933537165326,
            "unit": "ns",
            "range": "± 3.2025274369851826"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 537.0395002365112,
            "unit": "ns",
            "range": "± 2.7121886440833594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5387.442400614421,
            "unit": "ns",
            "range": "± 11.106672098875343"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5816.759407043457,
            "unit": "ns",
            "range": "± 18.10591309091167"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 480.15405718485516,
            "unit": "ns",
            "range": "± 32.471836808675015"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6757.069473266602,
            "unit": "ns",
            "range": "± 43.07926598181098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7389.059743245442,
            "unit": "ns",
            "range": "± 31.11873181695589"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8942841403186321,
            "unit": "ns",
            "range": "± 0.001391781651879852"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1984803552428882,
            "unit": "ns",
            "range": "± 0.03419398192921733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35465505222479504,
            "unit": "ns",
            "range": "± 0.0022445858449920506"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2323953645924728,
            "unit": "ns",
            "range": "± 0.022405831488662594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.764820327361425,
            "unit": "ns",
            "range": "± 0.31093854990295633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6201804135640465,
            "unit": "ns",
            "range": "± 0.0016003295067288678"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.498281686147054,
            "unit": "ns",
            "range": "± 0.0024802867115046806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8489555384318037,
            "unit": "ns",
            "range": "± 0.007132990038104385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9454175319671632,
            "unit": "ns",
            "range": "± 0.008788177826686179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6333629293441773,
            "unit": "ns",
            "range": "± 0.005530143646849702"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8015967197418215,
            "unit": "ns",
            "range": "± 0.0018225804805860522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3216369298299155,
            "unit": "ns",
            "range": "± 0.013615722359892278"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8680165964762367,
            "unit": "ns",
            "range": "± 0.0039133889843662745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 54.82795272270838,
            "unit": "ns",
            "range": "± 0.11994828181855856"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6288624645868937,
            "unit": "ns",
            "range": "± 0.0003498250877459438"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.791555881500244,
            "unit": "ns",
            "range": "± 0.37144622351939754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9466406297683716,
            "unit": "ns",
            "range": "± 0.005692666309856467"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9454383729298911,
            "unit": "ns",
            "range": "± 0.0014445176419735175"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6400853989919026,
            "unit": "ns",
            "range": "± 0.01352865812267035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9494325021107993,
            "unit": "ns",
            "range": "± 0.011501840547229098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9403213036855064,
            "unit": "ns",
            "range": "± 0.00018733795045191152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.337530463933945,
            "unit": "ns",
            "range": "± 0.14713249360798697"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 206.21296445528665,
            "unit": "ns",
            "range": "± 0.7046724850032716"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 902.0544411341349,
            "unit": "ns",
            "range": "± 2.8893569362059184"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.069593638181686,
            "unit": "ns",
            "range": "± 0.07083452429135567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.722707077860832,
            "unit": "ns",
            "range": "± 0.010903656304784407"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.339391301075617,
            "unit": "ns",
            "range": "± 0.11710665038557513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.4958781003952,
            "unit": "ns",
            "range": "± 0.6347351875293832"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.23416431744894,
            "unit": "ns",
            "range": "± 1.7730195663406607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9076696559786797,
            "unit": "ns",
            "range": "± 0.010128134509409869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1161003534992537,
            "unit": "ns",
            "range": "± 0.010877967580977668"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.9105346538126469,
            "unit": "ns",
            "range": "± 0.018843500962787845"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.972003529469172,
            "unit": "ns",
            "range": "± 0.18417213417910497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5146054004629455,
            "unit": "ns",
            "range": "± 0.01158532890129345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7112485567728677,
            "unit": "ns",
            "range": "± 0.003631103736745197"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.24665371576945,
            "unit": "ns",
            "range": "± 0.03649929250624304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9543177435795465,
            "unit": "ns",
            "range": "± 0.036844751777148306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.512734413146973,
            "unit": "ns",
            "range": "± 0.4189112214660318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 616.6005493799845,
            "unit": "ns",
            "range": "± 4.008017830593016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 79.92058277130127,
            "unit": "ns",
            "range": "± 2.6601290554842243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4981.275365193685,
            "unit": "ns",
            "range": "± 83.06038376276554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 520.5571635564169,
            "unit": "ns",
            "range": "± 31.622568519893438"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47629.99666341146,
            "unit": "ns",
            "range": "± 139.23711227717874"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 32.20332196354866,
            "unit": "ns",
            "range": "± 0.3926936363023173"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 54.115273793538414,
            "unit": "ns",
            "range": "± 0.7611707113437408"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 29.96726377805074,
            "unit": "ns",
            "range": "± 0.2245974792870653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 176.01379879315695,
            "unit": "ns",
            "range": "± 1.413913266433141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 78.70063543319702,
            "unit": "ns",
            "range": "± 0.5558162865444113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 118.55792065461476,
            "unit": "ns",
            "range": "± 1.1366380775844145"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 358.6635268529256,
            "unit": "ns",
            "range": "± 4.128561337034906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 521.4705642064413,
            "unit": "ns",
            "range": "± 1.3037138618818112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 276.94481229782104,
            "unit": "ns",
            "range": "± 3.506937330550077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1586.7628084818523,
            "unit": "ns",
            "range": "± 12.425455658135121"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 474.3883991241455,
            "unit": "ns",
            "range": "± 1.3762111027279653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1075.3453877766926,
            "unit": "ns",
            "range": "± 7.413099865664789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5486.9993082682295,
            "unit": "ns",
            "range": "± 33.8512094178148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6235.107765197754,
            "unit": "ns",
            "range": "± 55.431737584160594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3542.2484181722007,
            "unit": "ns",
            "range": "± 28.083081807613343"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 21333.29103088379,
            "unit": "ns",
            "range": "± 343.71879223386446"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6476.605082194011,
            "unit": "ns",
            "range": "± 68.77465493801071"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8829.035809834799,
            "unit": "ns",
            "range": "± 52.56294185013939"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1794917528283,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 62.631566524505615,
            "unit": "ns",
            "range": "± 0.5937219511278841"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2717.970527648926,
            "unit": "ns",
            "range": "± 95.40400820875095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 62.50539547204971,
            "unit": "ns",
            "range": "± 1.9780056966736348"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2850.663698832194,
            "unit": "ns",
            "range": "± 79.42768458562364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 75.60639538367589,
            "unit": "ns",
            "range": "± 0.8388526381250581"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 54.56264795859655,
            "unit": "ns",
            "range": "± 0.7666630278164394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 48.34243333339691,
            "unit": "ns",
            "range": "± 0.2531345750411588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 48.04718532164892,
            "unit": "ns",
            "range": "± 0.354592528927613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 17.456252644459408,
            "unit": "ns",
            "range": "± 0.47746528139124284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 67.17145546277364,
            "unit": "ns",
            "range": "± 1.0976673841390243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 58.810395916303,
            "unit": "ns",
            "range": "± 0.40556989852945274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 377.1871617635091,
            "unit": "ns",
            "range": "± 4.074080970641128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 455.23004452387494,
            "unit": "ns",
            "range": "± 8.918561976781751"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 70.62486626704533,
            "unit": "ns",
            "range": "± 1.3813750573624093"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 480.38432089487713,
            "unit": "ns",
            "range": "± 8.045565421179077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 530.0063460667928,
            "unit": "ns",
            "range": "± 3.29523831822543"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5728.5278244018555,
            "unit": "ns",
            "range": "± 67.30810379113912"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6022.800674438477,
            "unit": "ns",
            "range": "± 22.55184128769294"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 852.3762381871542,
            "unit": "ns",
            "range": "± 5.366682610341496"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6738.087521870931,
            "unit": "ns",
            "range": "± 91.6073385223181"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 8065.581924438477,
            "unit": "ns",
            "range": "± 82.72989491038248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.34178103879094124,
            "unit": "ns",
            "range": "± 0.006638396162970609"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7011360252896944,
            "unit": "ns",
            "range": "± 0.017226461904273634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3356742548445861,
            "unit": "ns",
            "range": "± 0.007494494200160896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.6554449982941151,
            "unit": "ns",
            "range": "± 0.015193936984629161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.670375883579254,
            "unit": "ns",
            "range": "± 0.15499858740446"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.9699194475809731,
            "unit": "ns",
            "range": "± 0.029196222276855626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.67481965637207,
            "unit": "ns",
            "range": "± 0.002999395281720109"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.92544029490153,
            "unit": "ns",
            "range": "± 0.004588293565436321"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9225906276702881,
            "unit": "ns",
            "range": "± 0.004410188387749102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6724179859161378,
            "unit": "ns",
            "range": "± 0.003949561812176261"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.3670154565175376,
            "unit": "ns",
            "range": "± 0.008440680115574188"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.9658573671976727,
            "unit": "ns",
            "range": "± 0.016851766210362166"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.9139013239542644,
            "unit": "ns",
            "range": "± 0.005064096087144473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 57.32458674907684,
            "unit": "ns",
            "range": "± 0.47602549381430553"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.9824416522979736,
            "unit": "ns",
            "range": "± 0.001358891793419806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 32.157209038734436,
            "unit": "ns",
            "range": "± 0.15497292355384967"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.8652161111831665,
            "unit": "ns",
            "range": "± 0.021965007354385287"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.8430380179087321,
            "unit": "ns",
            "range": "± 0.00264980118609394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6881206992467245,
            "unit": "ns",
            "range": "± 0.01656812604019243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0093782227834067,
            "unit": "ns",
            "range": "± 0.00624065446768361"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.0085950005849202,
            "unit": "ns",
            "range": "± 0.008185110466087896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.210579603910446,
            "unit": "ns",
            "range": "± 0.06535024475481432"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 190.99032334486643,
            "unit": "ns",
            "range": "± 1.4112238352541577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1003.7507330576578,
            "unit": "ns",
            "range": "± 4.2014930719316075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 20.726537545522053,
            "unit": "ns",
            "range": "± 0.05480434498753189"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 10.99835712214311,
            "unit": "ns",
            "range": "± 0.04379530761176439"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 7.231304203470548,
            "unit": "ns",
            "range": "± 0.043822510459894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 23.544924437999725,
            "unit": "ns",
            "range": "± 0.10251679654256537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 114.54117103417714,
            "unit": "ns",
            "range": "± 0.7626444911618202"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.6685982085764408,
            "unit": "ns",
            "range": "± 0.004054633652036579"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.6542166210711002,
            "unit": "ns",
            "range": "± 0.0021095206813212834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.3353208576639493,
            "unit": "ns",
            "range": "± 0.015215979393789289"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.558995654185614,
            "unit": "ns",
            "range": "± 0.14415129336661556"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.6674558197458585,
            "unit": "ns",
            "range": "± 0.00619163853877489"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0162705567975838,
            "unit": "ns",
            "range": "± 0.005854591045215258"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.980091124773026,
            "unit": "ns",
            "range": "± 0.35050329495038496"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.338388316333294,
            "unit": "ns",
            "range": "± 0.01277760127458541"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 30.95752916733424,
            "unit": "ns",
            "range": "± 0.6011704320660846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 551.1859629948934,
            "unit": "ns",
            "range": "± 8.2182460030214"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 90.6520797808965,
            "unit": "ns",
            "range": "± 1.8706909940080931"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4185.745803833008,
            "unit": "ns",
            "range": "± 44.262678781809825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 727.2538963953654,
            "unit": "ns",
            "range": "± 8.587863787947766"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 41715.23411051432,
            "unit": "ns",
            "range": "± 299.597438100451"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 43.122589349746704,
            "unit": "ns",
            "range": "± 0.6589951318453247"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 54.46749953428904,
            "unit": "ns",
            "range": "± 0.7444769858200442"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 35.833296497662865,
            "unit": "ns",
            "range": "± 0.36524578672781477"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 197.60905694961548,
            "unit": "ns",
            "range": "± 1.3645554544110068"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 78.76408978303273,
            "unit": "ns",
            "range": "± 0.9371797354202832"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 103.91242015361786,
            "unit": "ns",
            "range": "± 1.2232988026714489"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 358.1123023033142,
            "unit": "ns",
            "range": "± 3.7004715562077743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 427.37622324625653,
            "unit": "ns",
            "range": "± 5.274741183635132"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 347.5216636657715,
            "unit": "ns",
            "range": "± 3.4538737678172686"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1400.8115011850994,
            "unit": "ns",
            "range": "± 18.605257414749435"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 494.4084981282552,
            "unit": "ns",
            "range": "± 2.053973925200594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 707.5632626215616,
            "unit": "ns",
            "range": "± 10.382388700811632"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5305.261245727539,
            "unit": "ns",
            "range": "± 55.427832122257115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6012.7343343098955,
            "unit": "ns",
            "range": "± 25.36213583369725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3540.1003659566245,
            "unit": "ns",
            "range": "± 32.00251050489091"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18748.877298990887,
            "unit": "ns",
            "range": "± 96.03299372772231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6770.727549235026,
            "unit": "ns",
            "range": "± 66.60869907440619"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 11907.157079060873,
            "unit": "ns",
            "range": "± 245.21732637195447"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795003468711,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 45.23907981316248,
            "unit": "ns",
            "range": "± 0.3848826366774023"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2513.7386906941733,
            "unit": "ns",
            "range": "± 201.14002764290782"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 48.40877781311671,
            "unit": "ns",
            "range": "± 0.35178643138983906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2669.474568684896,
            "unit": "ns",
            "range": "± 52.77714540294988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 59.9163653254509,
            "unit": "ns",
            "range": "± 0.3605686374261"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 40.00899736086527,
            "unit": "ns",
            "range": "± 0.2758874533435693"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.375987112522125,
            "unit": "ns",
            "range": "± 0.16560179276568257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 39.14495486021042,
            "unit": "ns",
            "range": "± 1.375277733847125"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 12.907962953050932,
            "unit": "ns",
            "range": "± 0.3967018649074521"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 53.645945032437645,
            "unit": "ns",
            "range": "± 2.016840000560677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 44.41540731986364,
            "unit": "ns",
            "range": "± 0.41726832443916284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 300.87665971120197,
            "unit": "ns",
            "range": "± 6.3652170575787075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 312.3340977032979,
            "unit": "ns",
            "range": "± 0.773877731448932"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 49.15373166402181,
            "unit": "ns",
            "range": "± 0.15307415576510006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 352.2630887031555,
            "unit": "ns",
            "range": "± 0.8432611205223897"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 410.3379861513774,
            "unit": "ns",
            "range": "± 12.560992258398162"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4494.902046203613,
            "unit": "ns",
            "range": "± 44.08570796821008"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4757.357729593913,
            "unit": "ns",
            "range": "± 28.98035304995636"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 637.1078294118246,
            "unit": "ns",
            "range": "± 11.108101970169985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5550.440032958984,
            "unit": "ns",
            "range": "± 79.82709803016456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 6528.4173583984375,
            "unit": "ns",
            "range": "± 127.49547616551808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.28708972161014873,
            "unit": "ns",
            "range": "± 0.0007186998305949671"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.562011661628882,
            "unit": "ns",
            "range": "± 0.0030124229617749963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.29021255299448967,
            "unit": "ns",
            "range": "± 0.003994043586178553"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.6086389484504858,
            "unit": "ns",
            "range": "± 0.04265009555155379"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.576038479804993,
            "unit": "ns",
            "range": "± 0.03299250911808739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.6628822905222576,
            "unit": "ns",
            "range": "± 0.0022800695174351555"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4548149464925129,
            "unit": "ns",
            "range": "± 0.022741035946777625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.6385912799835207,
            "unit": "ns",
            "range": "± 0.014039100017746692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7827514877319336,
            "unit": "ns",
            "range": "± 0.007871016796549682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5712259082794189,
            "unit": "ns",
            "range": "± 0.0013118495751966196"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.1823025042215984,
            "unit": "ns",
            "range": "± 0.03930908372653698"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.6553187917073569,
            "unit": "ns",
            "range": "± 0.0061784250872371094"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.6194812018076579,
            "unit": "ns",
            "range": "± 0.0019611695012091176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 42.58896619081497,
            "unit": "ns",
            "range": "± 0.3068147938424448"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.8563286609649658,
            "unit": "ns",
            "range": "± 0.014428694393803098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 27.106446127096813,
            "unit": "ns",
            "range": "± 1.530052463942955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7452400776545208,
            "unit": "ns",
            "range": "± 0.027910975887795456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7128054132461547,
            "unit": "ns",
            "range": "± 0.0018618708398477034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5895088427861531,
            "unit": "ns",
            "range": "± 0.011151179173078223"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8574008525212605,
            "unit": "ns",
            "range": "± 0.001840925167701445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.716042474746704,
            "unit": "ns",
            "range": "± 0.0021267770795261156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 11.241920123497644,
            "unit": "ns",
            "range": "± 0.07136839689695534"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 155.12498116493225,
            "unit": "ns",
            "range": "± 1.0712090015672073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 827.0964488983154,
            "unit": "ns",
            "range": "± 5.824795505496344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 17.512363443772,
            "unit": "ns",
            "range": "± 0.010791836313472176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 9.334199652075768,
            "unit": "ns",
            "range": "± 0.044517013033854975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 6.05674509704113,
            "unit": "ns",
            "range": "± 0.019895805575936266"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 20.888096670309704,
            "unit": "ns",
            "range": "± 0.46819003250362023"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 98.47611474990845,
            "unit": "ns",
            "range": "± 0.27302527979864877"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.5686822036902109,
            "unit": "ns",
            "range": "± 0.010054268480983408"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.5797156219681104,
            "unit": "ns",
            "range": "± 0.014320210451389655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.2760205964247386,
            "unit": "ns",
            "range": "± 0.004377123394166273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.50064384440581,
            "unit": "ns",
            "range": "± 0.0738417856395329"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.5674964835246404,
            "unit": "ns",
            "range": "± 0.015072633463652979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 0.845952977736791,
            "unit": "ns",
            "range": "± 0.005949934817066754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 18.51414159933726,
            "unit": "ns",
            "range": "± 0.01495011680437008"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.0343574012319245,
            "unit": "ns",
            "range": "± 0.0586857623529761"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 23.506402055422466,
            "unit": "ns",
            "range": "± 0.3633750609240547"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 469.43605613708496,
            "unit": "ns",
            "range": "± 3.204189199714868"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 65.3743013938268,
            "unit": "ns",
            "range": "± 0.4334683310948782"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3506.0332260131836,
            "unit": "ns",
            "range": "± 52.94108713044051"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 487.1533613204956,
            "unit": "ns",
            "range": "± 1.8355249888491791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 34168.02575683594,
            "unit": "ns",
            "range": "± 419.4987891863239"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 35.14555291334788,
            "unit": "ns",
            "range": "± 0.15956200500205692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 42.23553134997686,
            "unit": "ns",
            "range": "± 0.9809898715729743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 30.539716164271038,
            "unit": "ns",
            "range": "± 0.27458861133947987"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 165.78457903862,
            "unit": "ns",
            "range": "± 5.855309701422958"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 66.04710308710735,
            "unit": "ns",
            "range": "± 0.6849615971563285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 86.7992969751358,
            "unit": "ns",
            "range": "± 2.1226071564648623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 283.91532548268634,
            "unit": "ns",
            "range": "± 7.121037944711735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 353.4417368570964,
            "unit": "ns",
            "range": "± 10.083431870166391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 308.3758343060811,
            "unit": "ns",
            "range": "± 3.9682296905078362"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1303.0742327372234,
            "unit": "ns",
            "range": "± 47.62313415456096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 431.768452167511,
            "unit": "ns",
            "range": "± 17.886450994680622"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 552.8291562398275,
            "unit": "ns",
            "range": "± 28.888772539917895"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4279.738388061523,
            "unit": "ns",
            "range": "± 120.13599620747955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5533.688100179036,
            "unit": "ns",
            "range": "± 158.87623396222733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3214.081962585449,
            "unit": "ns",
            "range": "± 289.8130846295807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 15583.912119547525,
            "unit": "ns",
            "range": "± 258.28500178556584"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5992.416493733724,
            "unit": "ns",
            "range": "± 115.0938377884385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 9524.244003295898,
            "unit": "ns",
            "range": "± 742.8985158889119"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795089559310,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 51.67411506175995,
            "unit": "ns",
            "range": "± 0.4322378906567399"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1570.0647010803223,
            "unit": "ns",
            "range": "± 8.699356957890862"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 57.33905149499575,
            "unit": "ns",
            "range": "± 0.04018615634219555"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1587.05091603597,
            "unit": "ns",
            "range": "± 4.499303806334244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 61.6048067410787,
            "unit": "ns",
            "range": "± 0.10400952696737456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 43.77725765109062,
            "unit": "ns",
            "range": "± 0.09530871188693892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.878432114919026,
            "unit": "ns",
            "range": "± 0.2796540837231219"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 34.081676264603935,
            "unit": "ns",
            "range": "± 0.4658472014129025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 11.999609291553497,
            "unit": "ns",
            "range": "± 0.1228109227814141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 41.23359255989393,
            "unit": "ns",
            "range": "± 0.2858098791691863"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 39.23930864532789,
            "unit": "ns",
            "range": "± 0.12172943085043335"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 280.67591460545856,
            "unit": "ns",
            "range": "± 2.2733590396390495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 280.1657322247823,
            "unit": "ns",
            "range": "± 0.8132577922112875"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 29.995046337445576,
            "unit": "ns",
            "range": "± 0.4307630023954684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 354.0637248357137,
            "unit": "ns",
            "range": "± 3.2824998442638265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 438.3647820154826,
            "unit": "ns",
            "range": "± 2.3513814363187198"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4375.460296630859,
            "unit": "ns",
            "range": "± 153.15638827788146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4438.901321411133,
            "unit": "ns",
            "range": "± 15.708780366940791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 305.76740678151447,
            "unit": "ns",
            "range": "± 1.1419655825925057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5164.088292439778,
            "unit": "ns",
            "range": "± 27.316955954240253"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5795.874150594075,
            "unit": "ns",
            "range": "± 21.54999987754347"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.5183291360735893,
            "unit": "ns",
            "range": "± 0.02275804623544533"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7621059666077296,
            "unit": "ns",
            "range": "± 0.020613323047220748"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.39267608026663464,
            "unit": "ns",
            "range": "± 0.00297541493268276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9060548345247904,
            "unit": "ns",
            "range": "± 0.012373886904258554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.884309018651644,
            "unit": "ns",
            "range": "± 0.1009606294024792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.212673161824544,
            "unit": "ns",
            "range": "± 0.011313046664164838"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.9173444531758623,
            "unit": "ns",
            "range": "± 0.001954246074978493"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.466704293568929,
            "unit": "ns",
            "range": "± 0.002664251457246292"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7863758548100789,
            "unit": "ns",
            "range": "± 0.0005092732741276371"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5535894816716512,
            "unit": "ns",
            "range": "± 0.003746499886073928"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.602090570449829,
            "unit": "ns",
            "range": "± 0.012613740921334736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.3579479255676272,
            "unit": "ns",
            "range": "± 0.0012548739800288865"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.470705857594808,
            "unit": "ns",
            "range": "± 0.005440096104870176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.739939868450165,
            "unit": "ns",
            "range": "± 0.18964557587323422"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5501748352050781,
            "unit": "ns",
            "range": "± 0.0002674735397019799"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.568487584590912,
            "unit": "ns",
            "range": "± 0.2661331108442607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7456605761845907,
            "unit": "ns",
            "range": "± 0.011518699905654652"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7387783810297647,
            "unit": "ns",
            "range": "± 0.004209996089027057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5596904754638672,
            "unit": "ns",
            "range": "± 0.01238285944068971"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.834063450495402,
            "unit": "ns",
            "range": "± 0.004386877433517067"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.705397229830424,
            "unit": "ns",
            "range": "± 0.015007954066373428"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 12.98483575383822,
            "unit": "ns",
            "range": "± 0.019167963366037374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 152.27917782465616,
            "unit": "ns",
            "range": "± 1.118217039203323"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 707.533871014913,
            "unit": "ns",
            "range": "± 3.9553149891453447"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.68854381640752,
            "unit": "ns",
            "range": "± 0.11183684411103595"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.69738313059012,
            "unit": "ns",
            "range": "± 0.08461448295367337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.128406152129173,
            "unit": "ns",
            "range": "± 0.007452642488277179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.463467121124268,
            "unit": "ns",
            "range": "± 0.044895400345838284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 122.11678743362427,
            "unit": "ns",
            "range": "± 0.08483969690341457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.4314174751440685,
            "unit": "ns",
            "range": "± 0.0201439526023161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.630180382480224,
            "unit": "ns",
            "range": "± 0.02161341711930991"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7337673008441925,
            "unit": "ns",
            "range": "± 0.007770869605465182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.375468845168749,
            "unit": "ns",
            "range": "± 0.012135963637191516"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.083098807682594,
            "unit": "ns",
            "range": "± 0.0027416205257418625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.4291087687015533,
            "unit": "ns",
            "range": "± 0.004475285238188677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.3671311934789,
            "unit": "ns",
            "range": "± 0.08223852652535084"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.4914714669187863,
            "unit": "ns",
            "range": "± 0.004658507687621351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 20.86161909500758,
            "unit": "ns",
            "range": "± 0.44337195916732425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 434.4238740603129,
            "unit": "ns",
            "range": "± 4.27834076588816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 56.909822046756744,
            "unit": "ns",
            "range": "± 0.5999922320422483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3589.5068060557046,
            "unit": "ns",
            "range": "± 30.33647267970712"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 397.72741889953613,
            "unit": "ns",
            "range": "± 23.015437121738355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 30528.760172526043,
            "unit": "ns",
            "range": "± 153.82539745799065"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.173356821139652,
            "unit": "ns",
            "range": "± 0.09034645470682752"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 36.687237491210304,
            "unit": "ns",
            "range": "± 0.08010761431096211"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 20.56380397081375,
            "unit": "ns",
            "range": "± 0.16665616950462178"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 142.80787404378256,
            "unit": "ns",
            "range": "± 7.872892303402595"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 55.93816113471985,
            "unit": "ns",
            "range": "± 0.3862757618649554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 66.74319181839626,
            "unit": "ns",
            "range": "± 0.6815110326271946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 266.88333861033124,
            "unit": "ns",
            "range": "± 1.1605612898535487"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 397.688893477122,
            "unit": "ns",
            "range": "± 6.3823201061124815"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 180.46442802747092,
            "unit": "ns",
            "range": "± 1.143260194619108"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1126.1013641357422,
            "unit": "ns",
            "range": "± 26.749340402700415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 336.6495367685954,
            "unit": "ns",
            "range": "± 2.2559410976345577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 427.0423029263814,
            "unit": "ns",
            "range": "± 3.8184317584486984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4289.626925150554,
            "unit": "ns",
            "range": "± 66.78943630126543"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4812.442779541016,
            "unit": "ns",
            "range": "± 33.96536641521144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2627.854394276937,
            "unit": "ns",
            "range": "± 25.373593058696677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 17944.9711710612,
            "unit": "ns",
            "range": "± 126.09968407587043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 4922.660428365071,
            "unit": "ns",
            "range": "± 37.249855619077195"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6570.084091186523,
            "unit": "ns",
            "range": "± 391.0041485204761"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795175988410,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 27.290629188219707,
            "unit": "ns",
            "range": "± 0.204517706607133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1137.8083896636963,
            "unit": "ns",
            "range": "± 13.012934871444164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 31.311682164669037,
            "unit": "ns",
            "range": "± 0.15993163115831352"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1168.388552347819,
            "unit": "ns",
            "range": "± 32.45927100783748"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 34.250437597433724,
            "unit": "ns",
            "range": "± 0.10494781336035763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 25.94830584526062,
            "unit": "ns",
            "range": "± 0.6167667551702288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 20.816278517246246,
            "unit": "ns",
            "range": "± 0.3055236328239995"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 18.12067041794459,
            "unit": "ns",
            "range": "± 0.2632879393758622"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 8.19633803764979,
            "unit": "ns",
            "range": "± 0.04828062277549749"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 30.041202068328857,
            "unit": "ns",
            "range": "± 0.27155069990205366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 25.984162191549938,
            "unit": "ns",
            "range": "± 1.0119558584476316"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 196.17475533485413,
            "unit": "ns",
            "range": "± 4.085903283606065"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 191.0742195447286,
            "unit": "ns",
            "range": "± 4.434227038967298"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 22.86391817529996,
            "unit": "ns",
            "range": "± 0.19519283697019219"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 238.02111927668253,
            "unit": "ns",
            "range": "± 1.9389727268622279"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 289.93491919835407,
            "unit": "ns",
            "range": "± 2.8984047616233606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 3913.724822998047,
            "unit": "ns",
            "range": "± 8.868828487843741"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 2632.3102811177573,
            "unit": "ns",
            "range": "± 18.096259874906934"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 224.8679812749227,
            "unit": "ns",
            "range": "± 4.25432400976002"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3223.535430908203,
            "unit": "ns",
            "range": "± 98.38972154345255"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 3965.01638285319,
            "unit": "ns",
            "range": "± 30.083241194902225"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.03415873398383459,
            "unit": "ns",
            "range": "± 0.05685857461081289"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.2888616273800532,
            "unit": "ns",
            "range": "± 0.03433317724340165"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.5202757672717174,
            "unit": "ns",
            "range": "± 0.020269748080369538"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.236153247455756,
            "unit": "ns",
            "range": "± 0.15173027258430835"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.3519286791483562,
            "unit": "ns",
            "range": "± 0.0020714257010839288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.3500368048350015,
            "unit": "ns",
            "range": "± 0.005938802746420427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.5081244837443035,
            "unit": "ns",
            "range": "± 0.009991904176898315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5288989321390788,
            "unit": "ns",
            "range": "± 0.0038815652707232494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.3645262387593587,
            "unit": "ns",
            "range": "± 0.002952103813058138"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.029627883911133,
            "unit": "ns",
            "range": "± 0.0040963331637058585"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.386174416859945,
            "unit": "ns",
            "range": "± 0.002574648537127402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.5004700419108072,
            "unit": "ns",
            "range": "± 0.005363478800073972"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 25.464349150657654,
            "unit": "ns",
            "range": "± 0.9697287050167661"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.2810972851117452,
            "unit": "ns",
            "range": "± 0.002440927464955017"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 18.862878153721493,
            "unit": "ns",
            "range": "± 0.059180372141361806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5044510478973389,
            "unit": "ns",
            "range": "± 0.0031262552586762177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5024045508702596,
            "unit": "ns",
            "range": "± 0.000049193463493867535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.4644784641265869,
            "unit": "ns",
            "range": "± 0.008372847293975664"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.5727206579844156,
            "unit": "ns",
            "range": "± 0.003129065008080839"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6340901254018148,
            "unit": "ns",
            "range": "± 0.03130879708769243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.37003356218338,
            "unit": "ns",
            "range": "± 0.13119411179185936"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 91.09763058026631,
            "unit": "ns",
            "range": "± 0.08690660899038143"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 613.4291617075602,
            "unit": "ns",
            "range": "± 5.38549187487735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 14.07592217127482,
            "unit": "ns",
            "range": "± 0.0836314068238651"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.411921242872874,
            "unit": "ns",
            "range": "± 0.023561677172694823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.026019198199113,
            "unit": "ns",
            "range": "± 0.03996428526501873"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 19.83553843696912,
            "unit": "ns",
            "range": "± 0.4872519521206781"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 81.80801475048065,
            "unit": "ns",
            "range": "± 0.332778858275578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.750466867039601,
            "unit": "ns",
            "range": "± 0.0019247351153406853"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.8062116031845411,
            "unit": "ns",
            "range": "± 0.010245555402468921"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.13812154717743397,
            "unit": "ns",
            "range": "± 0.0012985131627655366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 7.86022446056207,
            "unit": "ns",
            "range": "± 0.45326195788425117"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.0270958642164867,
            "unit": "ns",
            "range": "± 0.0038787153465214257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0086449434359868,
            "unit": "ns",
            "range": "± 0.00674705715073059"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 12.751563439766565,
            "unit": "ns",
            "range": "± 0.332649010059773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 0.8999803016583124,
            "unit": "ns",
            "range": "± 0.002529700912491749"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 15.075573404630026,
            "unit": "ns",
            "range": "± 0.1481975770391735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 290.9127588272095,
            "unit": "ns",
            "range": "± 0.3984907415533478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 38.37837938467661,
            "unit": "ns",
            "range": "± 0.7203410500912989"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2213.6293563842773,
            "unit": "ns",
            "range": "± 11.198823463320807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 276.25644938151044,
            "unit": "ns",
            "range": "± 6.1263343623517965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 21412.749369303387,
            "unit": "ns",
            "range": "± 23.597820734592588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 15.361254418889681,
            "unit": "ns",
            "range": "± 0.003237973094288822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 21.794778034090996,
            "unit": "ns",
            "range": "± 0.08937738808940278"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 13.984067191680273,
            "unit": "ns",
            "range": "± 0.42821442093279344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 95.9466034968694,
            "unit": "ns",
            "range": "± 1.0539964215608009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 38.231802225112915,
            "unit": "ns",
            "range": "± 0.1480373114512857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 44.60591967900594,
            "unit": "ns",
            "range": "± 0.32594090130617853"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 178.12799922625223,
            "unit": "ns",
            "range": "± 0.25170308995054147"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 229.79553826649985,
            "unit": "ns",
            "range": "± 0.8588095208862572"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 116.5001738468806,
            "unit": "ns",
            "range": "± 0.42260472298329904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 752.9211893081665,
            "unit": "ns",
            "range": "± 11.365423107244645"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 237.81816641489664,
            "unit": "ns",
            "range": "± 6.663334170308411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 269.9577293395996,
            "unit": "ns",
            "range": "± 0.8807769979369812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 2851.5529187520347,
            "unit": "ns",
            "range": "± 23.597073830585174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 3927.9930369059243,
            "unit": "ns",
            "range": "± 2.1883763581531888"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2088.28529103597,
            "unit": "ns",
            "range": "± 14.147449328212303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 11194.536239624023,
            "unit": "ns",
            "range": "± 43.866192196415135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3948.484494527181,
            "unit": "ns",
            "range": "± 1.5054431376147175"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 3540.173355102539,
            "unit": "ns",
            "range": "± 16.662763409266976"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795260397902,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 43.07704337437948,
            "unit": "ns",
            "range": "± 0.40158553677991005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2261.973949432373,
            "unit": "ns",
            "range": "± 48.20070003387583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 46.01242051521937,
            "unit": "ns",
            "range": "± 0.3435252534496242"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2396.265997568766,
            "unit": "ns",
            "range": "± 47.88577965811672"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 54.972809145847954,
            "unit": "ns",
            "range": "± 0.33168477547299974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 39.087655355532966,
            "unit": "ns",
            "range": "± 1.34960270041997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 37.583206474781036,
            "unit": "ns",
            "range": "± 0.21632211407153734"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 35.70987296104431,
            "unit": "ns",
            "range": "± 0.5079087406966709"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 13.513819773991903,
            "unit": "ns",
            "range": "± 0.2310349783776691"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 51.168126751979194,
            "unit": "ns",
            "range": "± 0.14228105155507223"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 47.37547154227892,
            "unit": "ns",
            "range": "± 0.3210029070113099"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 310.69816573460895,
            "unit": "ns",
            "range": "± 13.54664587832595"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 310.0391532580058,
            "unit": "ns",
            "range": "± 7.133052868791456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 68.18275556961696,
            "unit": "ns",
            "range": "± 5.054401465739269"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 443.8283866246541,
            "unit": "ns",
            "range": "± 1.77520783527755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 424.9693139394124,
            "unit": "ns",
            "range": "± 0.8920531821954394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4364.723615010579,
            "unit": "ns",
            "range": "± 115.59226847041081"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4334.66086324056,
            "unit": "ns",
            "range": "± 16.572710634470592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 592.1092974344889,
            "unit": "ns",
            "range": "± 6.366887364051191"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5067.002787272136,
            "unit": "ns",
            "range": "± 66.41304234824284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5705.902239481608,
            "unit": "ns",
            "range": "± 175.69531582579654"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.40519653633236885,
            "unit": "ns",
            "range": "± 0.0022764752025153778"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.3936536945402622,
            "unit": "ns",
            "range": "± 0.006966934940191892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.001791426291068395,
            "unit": "ns",
            "range": "± 0.0020967063949891038"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.42685673758387566,
            "unit": "ns",
            "range": "± 0.009211590850440182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.467193360129992,
            "unit": "ns",
            "range": "± 0.15522851337930796"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.5765424931844076,
            "unit": "ns",
            "range": "± 0.0008479297333876941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.5661227410634357,
            "unit": "ns",
            "range": "± 0.003941336857319593"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.38288876024882,
            "unit": "ns",
            "range": "± 0.002593666923109811"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.6609083255132039,
            "unit": "ns",
            "range": "± 0.0015371648517395627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.4458901373545329,
            "unit": "ns",
            "range": "± 0.00037146117326237234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.0610749861399331,
            "unit": "ns",
            "range": "± 0.0027827129289203006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.5687582302093508,
            "unit": "ns",
            "range": "± 0.0006927092986096389"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.3696001688639325,
            "unit": "ns",
            "range": "± 0.008541518298067841"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 39.78909707069397,
            "unit": "ns",
            "range": "± 0.39801101415476997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.7760185836156209,
            "unit": "ns",
            "range": "± 0.00021337710614791343"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 23.29956861337026,
            "unit": "ns",
            "range": "± 0.06211092491138215"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.6575430927276611,
            "unit": "ns",
            "range": "± 0.0002639916079220244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.6594115209579468,
            "unit": "ns",
            "range": "± 0.0022483935624459904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.527340152422587,
            "unit": "ns",
            "range": "± 0.00026265732875114167"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.7900933062235515,
            "unit": "ns",
            "range": "± 0.0016394518297013776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6593253434499106,
            "unit": "ns",
            "range": "± 0.0004171361461569021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 9.805882140994072,
            "unit": "ns",
            "range": "± 0.051538677185212656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 138.15606609980264,
            "unit": "ns",
            "range": "± 0.6640265944493593"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 694.357860883077,
            "unit": "ns",
            "range": "± 6.960777087007513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 17.905243148406345,
            "unit": "ns",
            "range": "± 0.019257090816132444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 10.071251029769579,
            "unit": "ns",
            "range": "± 0.02755810891785619"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 6.286688367525737,
            "unit": "ns",
            "range": "± 0.006982221596569792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 19.00707373023033,
            "unit": "ns",
            "range": "± 0.011897169437743441"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 93.16060467561086,
            "unit": "ns",
            "range": "± 0.14185368448410993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.519902008275191,
            "unit": "ns",
            "range": "± 0.0021118348725634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.4601104060808818,
            "unit": "ns",
            "range": "± 0.00624091523917312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.15901448763906956,
            "unit": "ns",
            "range": "± 0.0036879907041838128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.127847959597906,
            "unit": "ns",
            "range": "± 0.13423023088859556"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.5632531928519408,
            "unit": "ns",
            "range": "± 0.007792910726596318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0327735592921574,
            "unit": "ns",
            "range": "± 0.0006933699952179538"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 16.38947402437528,
            "unit": "ns",
            "range": "± 0.22895480551788566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.6175471767783165,
            "unit": "ns",
            "range": "± 0.00743543492078409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 22.82673503955205,
            "unit": "ns",
            "range": "± 0.16814423827323388"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 420.93415514628094,
            "unit": "ns",
            "range": "± 8.831001923307431"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 62.2941067814827,
            "unit": "ns",
            "range": "± 0.8713234222892086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3180.0628776550293,
            "unit": "ns",
            "range": "± 7.248600120127244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 436.69187688827515,
            "unit": "ns",
            "range": "± 5.867432772519483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 29596.662994384766,
            "unit": "ns",
            "range": "± 90.83018391700644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.975713809331257,
            "unit": "ns",
            "range": "± 0.15744815932960804"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 44.08693790435791,
            "unit": "ns",
            "range": "± 0.6579592281840574"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 28.77064299583435,
            "unit": "ns",
            "range": "± 0.41060917013250575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 147.49164628982544,
            "unit": "ns",
            "range": "± 1.2554180357048315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 61.19568647940954,
            "unit": "ns",
            "range": "± 0.487492767068773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 84.02984005212784,
            "unit": "ns",
            "range": "± 1.218928207495028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 267.25370168685913,
            "unit": "ns",
            "range": "± 5.509238904136163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 349.6052066485087,
            "unit": "ns",
            "range": "± 1.6047379996913245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 237.07611854871115,
            "unit": "ns",
            "range": "± 9.003892602690387"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1221.9405326843262,
            "unit": "ns",
            "range": "± 36.22941103937169"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 403.5214343070984,
            "unit": "ns",
            "range": "± 0.32070907205445776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 588.9370498657227,
            "unit": "ns",
            "range": "± 48.304097168527505"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3703.6525955200195,
            "unit": "ns",
            "range": "± 16.47577623200775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4853.37654876709,
            "unit": "ns",
            "range": "± 108.55317232878893"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3201.86651357015,
            "unit": "ns",
            "range": "± 79.28835831615582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18016.054463704426,
            "unit": "ns",
            "range": "± 67.78866654203766"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5297.839986165364,
            "unit": "ns",
            "range": "± 32.12425299740015"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8614.126703898111,
            "unit": "ns",
            "range": "± 366.4139053415734"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795348005657,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 68.83014116684596,
            "unit": "ns",
            "range": "± 0.504896545929067"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2687.6690216064453,
            "unit": "ns",
            "range": "± 98.6053161902692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 71.69637956221898,
            "unit": "ns",
            "range": "± 0.6707120840782644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2925.6499557495117,
            "unit": "ns",
            "range": "± 58.05546256209253"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 88.69894860188167,
            "unit": "ns",
            "range": "± 0.36574697018992613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.18479307492574,
            "unit": "ns",
            "range": "± 0.349094724636098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 49.80931184689204,
            "unit": "ns",
            "range": "± 0.17639732945240225"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 52.258989771207176,
            "unit": "ns",
            "range": "± 0.20519551061284608"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 21.264650185902912,
            "unit": "ns",
            "range": "± 0.7000512437110078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 70.75373796621959,
            "unit": "ns",
            "range": "± 0.3695434822500945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 62.56010411183039,
            "unit": "ns",
            "range": "± 0.04833279193612858"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 401.6897970835368,
            "unit": "ns",
            "range": "± 0.4746132295680734"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 478.29383277893066,
            "unit": "ns",
            "range": "± 8.076205041097731"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 93.74345207214355,
            "unit": "ns",
            "range": "± 0.8113866245057798"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 501.8913456598918,
            "unit": "ns",
            "range": "± 4.6185334118011"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 550.6628805796305,
            "unit": "ns",
            "range": "± 1.6921615902706957"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5960.765609741211,
            "unit": "ns",
            "range": "± 7.749633039759269"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6301.312327067058,
            "unit": "ns",
            "range": "± 32.57180091455478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 1125.6414031982422,
            "unit": "ns",
            "range": "± 2.752385401930009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6897.866923014323,
            "unit": "ns",
            "range": "± 14.828117753272922"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 8242.003107706705,
            "unit": "ns",
            "range": "± 65.92351999415341"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.3381780795753002,
            "unit": "ns",
            "range": "± 0.00172242101911677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6782111811141173,
            "unit": "ns",
            "range": "± 0.0019835866385579447"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3407275217274825,
            "unit": "ns",
            "range": "± 0.005694731981115881"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.687062448511521,
            "unit": "ns",
            "range": "± 0.008342349582628037"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.19637011984984,
            "unit": "ns",
            "range": "± 0.07358607951632952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.03453689956665,
            "unit": "ns",
            "range": "± 0.00434327152464952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.696513335545858,
            "unit": "ns",
            "range": "± 0.004500666880710109"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.9579741058349611,
            "unit": "ns",
            "range": "± 0.012856484896973063"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.937282341003418,
            "unit": "ns",
            "range": "± 0.008687706160998041"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.688417475382487,
            "unit": "ns",
            "range": "± 0.0025289633447933744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.389469394048055,
            "unit": "ns",
            "range": "± 0.0008796032304888578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.9790482699076335,
            "unit": "ns",
            "range": "± 0.0014453600827641826"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.9512697639465333,
            "unit": "ns",
            "range": "± 0.002701957889829927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 59.59106467167536,
            "unit": "ns",
            "range": "± 0.40921092974039014"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6874211238225301,
            "unit": "ns",
            "range": "± 0.004108399338188838"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 34.514011899630226,
            "unit": "ns",
            "range": "± 0.0403760651449185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9049108692804971,
            "unit": "ns",
            "range": "± 0.05346945093186837"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.923237871805827,
            "unit": "ns",
            "range": "± 0.03219832623467544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6864681663513182,
            "unit": "ns",
            "range": "± 0.00014801738729504306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0252387981414797,
            "unit": "ns",
            "range": "± 0.0014088928410890148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.8602398970921833,
            "unit": "ns",
            "range": "± 0.002061510526881299"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.418291042248407,
            "unit": "ns",
            "range": "± 0.024826403288464974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 200.19679617881775,
            "unit": "ns",
            "range": "± 0.3407248118274882"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1011.5034211476644,
            "unit": "ns",
            "range": "± 1.5609252112221474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.063480367263157,
            "unit": "ns",
            "range": "± 0.041624529284061226"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.153556192914644,
            "unit": "ns",
            "range": "± 0.00883827106870466"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 7.0509006430705385,
            "unit": "ns",
            "range": "± 0.012347176439575377"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 23.97344347834587,
            "unit": "ns",
            "range": "± 0.15394430388792774"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 117.59812347094218,
            "unit": "ns",
            "range": "± 0.5800443442919402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.6718840226531029,
            "unit": "ns",
            "range": "± 0.002808945171558857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.6765970500806967,
            "unit": "ns",
            "range": "± 0.009707578332394773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.3419845749934514,
            "unit": "ns",
            "range": "± 0.006523144893902454"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.868935366471609,
            "unit": "ns",
            "range": "± 0.03875433430966277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.6776509483655294,
            "unit": "ns",
            "range": "± 0.0012549975844207838"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0325361254314582,
            "unit": "ns",
            "range": "± 0.0037586422246064346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.43379854162534,
            "unit": "ns",
            "range": "± 0.1157742174199793"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.454778420428435,
            "unit": "ns",
            "range": "± 0.025121359617414647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 34.513167361418404,
            "unit": "ns",
            "range": "± 0.5871617273636366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 570.3060229619344,
            "unit": "ns",
            "range": "± 0.12032253522512898"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 116.22652824719746,
            "unit": "ns",
            "range": "± 2.341975265459411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4426.990859985352,
            "unit": "ns",
            "range": "± 8.659692715958197"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 931.7992451985677,
            "unit": "ns",
            "range": "± 10.602913508532513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 44215.201985677086,
            "unit": "ns",
            "range": "± 66.68207652618408"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 46.33719199895859,
            "unit": "ns",
            "range": "± 0.20613722728141598"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 57.91543445984522,
            "unit": "ns",
            "range": "± 0.032813007819126966"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 39.02235855658849,
            "unit": "ns",
            "range": "± 0.14757879554465816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 205.62754289309183,
            "unit": "ns",
            "range": "± 0.6075061814784094"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 85.08319735527039,
            "unit": "ns",
            "range": "± 0.15281283344727392"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 114.17035973072052,
            "unit": "ns",
            "range": "± 0.3297961371354954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 374.45359627405804,
            "unit": "ns",
            "range": "± 1.110972340934655"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 463.06464465459186,
            "unit": "ns",
            "range": "± 1.2548940917343663"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 371.5993086496989,
            "unit": "ns",
            "range": "± 0.8401153964121385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1561.4379819234211,
            "unit": "ns",
            "range": "± 2.36680573958042"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 530.8890581130981,
            "unit": "ns",
            "range": "± 1.2276560070397864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 854.0471312204996,
            "unit": "ns",
            "range": "± 1.2661821632872092"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5764.028915405273,
            "unit": "ns",
            "range": "± 17.37229305379206"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6483.064598083496,
            "unit": "ns",
            "range": "± 17.689456406098177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3974.1966501871743,
            "unit": "ns",
            "range": "± 1.4540011805968434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 21330.795150756836,
            "unit": "ns",
            "range": "± 86.48929887616755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 7082.329872131348,
            "unit": "ns",
            "range": "± 38.15889955801977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 13602.38363647461,
            "unit": "ns",
            "range": "± 5.386306482631468"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795439424614,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 31.16855811079343,
            "unit": "ns",
            "range": "± 1.9359075109503188"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1320.794469197591,
            "unit": "ns",
            "range": "± 107.59084848637904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 34.326537758111954,
            "unit": "ns",
            "range": "± 1.3892741387982166"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1270.7014916737874,
            "unit": "ns",
            "range": "± 5.973732951172227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 41.549334148565926,
            "unit": "ns",
            "range": "± 0.236014935215984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 28.376402129729588,
            "unit": "ns",
            "range": "± 0.5172671528679965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 19.15396739045779,
            "unit": "ns",
            "range": "± 0.22594864604392284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 21.703790694475174,
            "unit": "ns",
            "range": "± 0.5396653471243368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 9.361801634232203,
            "unit": "ns",
            "range": "± 0.5559418391080517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 34.69079782565435,
            "unit": "ns",
            "range": "± 2.994316406535662"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 28.958146651585896,
            "unit": "ns",
            "range": "± 0.2293692415949236"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 230.52472686767578,
            "unit": "ns",
            "range": "± 10.632424688374517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 221.52019516626993,
            "unit": "ns",
            "range": "± 5.708607072760823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 25.437052855889004,
            "unit": "ns",
            "range": "± 0.3036472716597186"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 274.98340463638306,
            "unit": "ns",
            "range": "± 1.739105196536439"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 324.8339384396871,
            "unit": "ns",
            "range": "± 1.3177845893044768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4532.711776733398,
            "unit": "ns",
            "range": "± 154.97859461000309"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 2983.329355875651,
            "unit": "ns",
            "range": "± 63.583668496293626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 230.58869814872742,
            "unit": "ns",
            "range": "± 2.3392772309982877"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3551.9241231282554,
            "unit": "ns",
            "range": "± 84.99087780034526"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4380.8949788411455,
            "unit": "ns",
            "range": "± 53.59786491561718"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.2154423389583826,
            "unit": "ns",
            "range": "± 0.003991547409253951"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.23433387589951357,
            "unit": "ns",
            "range": "± 0.014827065055148523"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.45305541157722473,
            "unit": "ns",
            "range": "± 0.04198043184617824"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.119738335410754,
            "unit": "ns",
            "range": "± 0.1344394553572635"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4555996007919312,
            "unit": "ns",
            "range": "± 0.04713129756001034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4071091950734456,
            "unit": "ns",
            "range": "± 0.020783816715794063"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.619971144358317,
            "unit": "ns",
            "range": "± 0.07163562183662854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5600552358627319,
            "unit": "ns",
            "range": "± 0.006867701374721374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.39148373317718504,
            "unit": "ns",
            "range": "± 0.005807984879400569"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.098962054570516,
            "unit": "ns",
            "range": "± 0.013376808739061056"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.463614576657613,
            "unit": "ns",
            "range": "± 0.013250772153525256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.6323294734954834,
            "unit": "ns",
            "range": "± 0.04450845911014334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 26.33864547808965,
            "unit": "ns",
            "range": "± 0.3504627091201494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.3630437324841817,
            "unit": "ns",
            "range": "± 0.011180929104554498"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 20.659599165121715,
            "unit": "ns",
            "range": "± 0.7396400280649043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5514417511622111,
            "unit": "ns",
            "range": "± 0.012711255345461832"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5511365337371826,
            "unit": "ns",
            "range": "± 0.014326555747982996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.518200371424357,
            "unit": "ns",
            "range": "± 0.04587231684962105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.6211938975652059,
            "unit": "ns",
            "range": "± 0.00310083613917391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6723896525700886,
            "unit": "ns",
            "range": "± 0.005019574795196569"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 9.207926367719969,
            "unit": "ns",
            "range": "± 0.004033856260232541"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 108.87902700901031,
            "unit": "ns",
            "range": "± 2.681800417761658"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 572.0904264450073,
            "unit": "ns",
            "range": "± 34.5147990395581"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.2109298457702,
            "unit": "ns",
            "range": "± 0.41621968428320205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 8.063917885224024,
            "unit": "ns",
            "range": "± 0.20602591185925215"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.799998514354229,
            "unit": "ns",
            "range": "± 0.12866178000665576"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 20.793496777613957,
            "unit": "ns",
            "range": "± 0.8319814514203524"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 88.61181100209554,
            "unit": "ns",
            "range": "± 1.8563881709460597"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.8497693886359533,
            "unit": "ns",
            "range": "± 0.08189507010885075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.9053485927482446,
            "unit": "ns",
            "range": "± 0.0860440713730865"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.1481911657998959,
            "unit": "ns",
            "range": "± 0.004819905975670624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 8.291130294402441,
            "unit": "ns",
            "range": "± 0.11568125350253336"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.221202813088894,
            "unit": "ns",
            "range": "± 0.10933084458891817"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.110147235294183,
            "unit": "ns",
            "range": "± 0.0041736716883089805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 14.625523289044699,
            "unit": "ns",
            "range": "± 0.35796890515609564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.0374728466073673,
            "unit": "ns",
            "range": "± 0.14888779213233572"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 17.542762726545334,
            "unit": "ns",
            "range": "± 0.13554611205932535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 320.1358660062154,
            "unit": "ns",
            "range": "± 4.427971793045929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 63.04328419764837,
            "unit": "ns",
            "range": "± 1.5912209653627425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2812.742441813151,
            "unit": "ns",
            "range": "± 61.5246184200013"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 424.76185909907025,
            "unit": "ns",
            "range": "± 14.169148157064473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 25686.945078531902,
            "unit": "ns",
            "range": "± 638.53999238057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 18.290282259384792,
            "unit": "ns",
            "range": "± 0.4486723782481354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 25.637809266646702,
            "unit": "ns",
            "range": "± 0.4431924298712119"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 18.32175847887993,
            "unit": "ns",
            "range": "± 0.9428902021440533"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 113.42575927575429,
            "unit": "ns",
            "range": "± 3.5858931210206357"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 45.19156712293625,
            "unit": "ns",
            "range": "± 0.8548116856419681"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 56.25860321521759,
            "unit": "ns",
            "range": "± 3.1190415262416775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 219.18078589439392,
            "unit": "ns",
            "range": "± 5.539074175327441"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 333.0637798309326,
            "unit": "ns",
            "range": "± 2.815670582716148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 135.0067830880483,
            "unit": "ns",
            "range": "± 1.0838974203868512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 936.594719250997,
            "unit": "ns",
            "range": "± 21.603370164184685"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 284.1248237291972,
            "unit": "ns",
            "range": "± 4.64802497881177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 375.90709257125854,
            "unit": "ns",
            "range": "± 4.038796255972102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3938.8413149515786,
            "unit": "ns",
            "range": "± 137.25868272910847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4456.863892873128,
            "unit": "ns",
            "range": "± 380.6362532133756"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2902.7379760742188,
            "unit": "ns",
            "range": "± 92.7754085205614"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 14211.056762695312,
            "unit": "ns",
            "range": "± 868.3982314853552"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3951.3497721354165,
            "unit": "ns",
            "range": "± 61.42643429241979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 4977.599110921224,
            "unit": "ns",
            "range": "± 32.693028099052825"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795529034722,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 62.00183723370234,
            "unit": "ns",
            "range": "± 1.2591183652355993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2066.4886004130044,
            "unit": "ns",
            "range": "± 67.85954777669276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 69.30508510271709,
            "unit": "ns",
            "range": "± 1.00601587777684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2051.6973864237466,
            "unit": "ns",
            "range": "± 54.82804524957573"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 75.60911629597346,
            "unit": "ns",
            "range": "± 1.0754084226736054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 61.36589848995209,
            "unit": "ns",
            "range": "± 0.8235317825093501"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 40.273719231287636,
            "unit": "ns",
            "range": "± 0.2758875819358283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 37.168006002902985,
            "unit": "ns",
            "range": "± 0.5886762452999003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.487913151582083,
            "unit": "ns",
            "range": "± 0.13938813612007447"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 58.25680657227834,
            "unit": "ns",
            "range": "± 0.9238426921431017"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 52.10655508438746,
            "unit": "ns",
            "range": "± 0.5490232406057549"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 395.8443452517192,
            "unit": "ns",
            "range": "± 6.993263337506391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 399.80296834309894,
            "unit": "ns",
            "range": "± 6.40455601680758"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 50.09743347764015,
            "unit": "ns",
            "range": "± 1.3629324391119677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 459.40898577372235,
            "unit": "ns",
            "range": "± 5.7772285763945055"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 549.1669686635336,
            "unit": "ns",
            "range": "± 6.441939304664463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5637.925282796224,
            "unit": "ns",
            "range": "± 88.58091446734007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6059.250017801921,
            "unit": "ns",
            "range": "± 85.82473124348428"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 523.3359429041544,
            "unit": "ns",
            "range": "± 32.8538792166344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6609.860542297363,
            "unit": "ns",
            "range": "± 12.528896537041195"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7479.2584228515625,
            "unit": "ns",
            "range": "± 173.08144746819934"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8943018428981304,
            "unit": "ns",
            "range": "± 0.0017921246848109254"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.174709316343069,
            "unit": "ns",
            "range": "± 0.018088725302184732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.349704772233963,
            "unit": "ns",
            "range": "± 0.001174879917872163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2088650986552238,
            "unit": "ns",
            "range": "± 0.0070215350625947495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.75708224872748,
            "unit": "ns",
            "range": "± 0.21512534389089483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.629869693756103,
            "unit": "ns",
            "range": "± 0.022393105082516507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.498286355336507,
            "unit": "ns",
            "range": "± 0.0015261740339699514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8653963877360025,
            "unit": "ns",
            "range": "± 0.02000261011061177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9431677382787068,
            "unit": "ns",
            "range": "± 0.0037831388816106453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6340515133539836,
            "unit": "ns",
            "range": "± 0.007253938669142427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8006331043243406,
            "unit": "ns",
            "range": "± 0.0009236356152800887"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.308337061564128,
            "unit": "ns",
            "range": "± 0.002256459707853424"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8684163500467936,
            "unit": "ns",
            "range": "± 0.021406824158352128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 55.67712036768595,
            "unit": "ns",
            "range": "± 0.6797576206451282"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6323627923329671,
            "unit": "ns",
            "range": "± 0.005153289141552378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.09634200731913,
            "unit": "ns",
            "range": "± 0.1492660953468649"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9403046442667643,
            "unit": "ns",
            "range": "± 0.0006165298602983964"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9404207000732421,
            "unit": "ns",
            "range": "± 0.0005159072101259827"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.630195145924886,
            "unit": "ns",
            "range": "± 0.0004391776220721789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9466158088048299,
            "unit": "ns",
            "range": "± 0.0036563317616961234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9430538778305054,
            "unit": "ns",
            "range": "± 0.0006260971688239736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 15.264033863941828,
            "unit": "ns",
            "range": "± 0.15936059670342018"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 191.63728737831116,
            "unit": "ns",
            "range": "± 1.1003131048817754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 912.2332744598389,
            "unit": "ns",
            "range": "± 13.032807350731487"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.06580172975858,
            "unit": "ns",
            "range": "± 0.1633410084369594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.789915968974432,
            "unit": "ns",
            "range": "± 0.08769035099411059"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.300147379438082,
            "unit": "ns",
            "range": "± 0.049210709611843054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.368109613657,
            "unit": "ns",
            "range": "± 0.14539006300135499"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.5682020187378,
            "unit": "ns",
            "range": "± 1.1222047827823627"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 2.0057410448789597,
            "unit": "ns",
            "range": "± 0.01502294281220043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.113497649629911,
            "unit": "ns",
            "range": "± 0.00814552273649678"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.017647462586562,
            "unit": "ns",
            "range": "± 0.0007213036904248662"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.594176108638445,
            "unit": "ns",
            "range": "± 0.027943290738857186"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.546437573929628,
            "unit": "ns",
            "range": "± 0.010891676004467625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.7599619552493095,
            "unit": "ns",
            "range": "± 0.03252133880351455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.05522025624911,
            "unit": "ns",
            "range": "± 0.3750957820001267"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9425868168473244,
            "unit": "ns",
            "range": "± 0.0028999002961071357"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 30.564453999201458,
            "unit": "ns",
            "range": "± 0.2839749923087867"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 681.6334679921468,
            "unit": "ns",
            "range": "± 6.180712125134501"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 75.60704418023427,
            "unit": "ns",
            "range": "± 3.454234136377597"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5256.593098958333,
            "unit": "ns",
            "range": "± 56.145013439083385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 562.3598171869913,
            "unit": "ns",
            "range": "± 40.93095748295823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47887.42714436849,
            "unit": "ns",
            "range": "± 867.7978068342303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.96826195716858,
            "unit": "ns",
            "range": "± 0.1374734583885876"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 47.550598780314125,
            "unit": "ns",
            "range": "± 0.1483847664548526"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.79734789331754,
            "unit": "ns",
            "range": "± 0.44336015827450376"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 171.891331354777,
            "unit": "ns",
            "range": "± 0.7691322180555178"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 72.5306224624316,
            "unit": "ns",
            "range": "± 1.2686241510630634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 112.3071140050888,
            "unit": "ns",
            "range": "± 1.877542792760869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 333.52731196085614,
            "unit": "ns",
            "range": "± 3.5654600342781326"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 489.9489049911499,
            "unit": "ns",
            "range": "± 1.6555056135074167"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 260.2443272272746,
            "unit": "ns",
            "range": "± 2.2365194977169827"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1506.9690526326497,
            "unit": "ns",
            "range": "± 39.509348969456354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 483.34696197509766,
            "unit": "ns",
            "range": "± 1.8699596994914895"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1025.8450787862141,
            "unit": "ns",
            "range": "± 38.49729636057594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5259.78409576416,
            "unit": "ns",
            "range": "± 13.163192832042098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6089.119552612305,
            "unit": "ns",
            "range": "± 156.19414981096904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3405.7426261901855,
            "unit": "ns",
            "range": "± 17.99811961739842"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19732.931915283203,
            "unit": "ns",
            "range": "± 72.10583077712523"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6021.882532755534,
            "unit": "ns",
            "range": "± 80.34875207353802"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7993.254491170247,
            "unit": "ns",
            "range": "± 174.3420558764272"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795612561469,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 64.36255238453548,
            "unit": "ns",
            "range": "± 1.6316672082734531"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2002.6717859903972,
            "unit": "ns",
            "range": "± 83.27641853550844"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 76.58521342277527,
            "unit": "ns",
            "range": "± 1.096430839937048"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2022.1381530761719,
            "unit": "ns",
            "range": "± 35.74435717570561"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 83.4755442738533,
            "unit": "ns",
            "range": "± 3.537235962832383"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 63.43702640136083,
            "unit": "ns",
            "range": "± 2.099673470233479"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 40.86768168210983,
            "unit": "ns",
            "range": "± 2.0265282162308784"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 41.180583119392395,
            "unit": "ns",
            "range": "± 1.5716655519094151"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.32164380947749,
            "unit": "ns",
            "range": "± 0.9074894769581797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 60.56600181261698,
            "unit": "ns",
            "range": "± 0.7577440052423826"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 53.2752540409565,
            "unit": "ns",
            "range": "± 0.19148280070179974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 416.9655022621155,
            "unit": "ns",
            "range": "± 2.076707284796315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 410.7978442509969,
            "unit": "ns",
            "range": "± 7.840839128527794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 46.21595884362856,
            "unit": "ns",
            "range": "± 1.4568755792704022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 488.27657922108966,
            "unit": "ns",
            "range": "± 2.3509883214863234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 571.8712371190389,
            "unit": "ns",
            "range": "± 5.25926782509778"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5975.569501241048,
            "unit": "ns",
            "range": "± 52.01425399747431"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6019.3986892700195,
            "unit": "ns",
            "range": "± 74.8532701268563"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 581.9158852895101,
            "unit": "ns",
            "range": "± 50.15546971436434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7032.519744873047,
            "unit": "ns",
            "range": "± 189.51926689508178"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7618.869496663411,
            "unit": "ns",
            "range": "± 50.27772594405418"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8970475705961386,
            "unit": "ns",
            "range": "± 0.0030411914025686637"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1752959415316582,
            "unit": "ns",
            "range": "± 0.017106571326739466"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35309381037950516,
            "unit": "ns",
            "range": "± 0.010822383621104003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.874286877612273,
            "unit": "ns",
            "range": "± 0.012432187464869064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.779619226853052,
            "unit": "ns",
            "range": "± 0.3322596586671213"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.620264146169027,
            "unit": "ns",
            "range": "± 0.004925825375534018"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4972535324096676,
            "unit": "ns",
            "range": "± 0.0016127569379127996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.856043546040853,
            "unit": "ns",
            "range": "± 0.0329445047294067"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9621580429077148,
            "unit": "ns",
            "range": "± 0.000941739560986152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.628854063351949,
            "unit": "ns",
            "range": "± 0.002318144588679133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8196523927052815,
            "unit": "ns",
            "range": "± 0.014192329564387488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.310945251464844,
            "unit": "ns",
            "range": "± 0.008035222669028397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8483846448262535,
            "unit": "ns",
            "range": "± 0.0108302116134965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 54.947120328744255,
            "unit": "ns",
            "range": "± 0.7216291606605356"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6403347050348918,
            "unit": "ns",
            "range": "± 0.006204787557706411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.27746546268463,
            "unit": "ns",
            "range": "± 0.47784792268202364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9455247615178425,
            "unit": "ns",
            "range": "± 0.0043365802951429696"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9498988869984945,
            "unit": "ns",
            "range": "± 0.009582125120759837"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6295996961593628,
            "unit": "ns",
            "range": "± 0.000598409554086708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9431723251342774,
            "unit": "ns",
            "range": "± 0.0007312784762691476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9467812770207723,
            "unit": "ns",
            "range": "± 0.005221258378351254"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.294122268756231,
            "unit": "ns",
            "range": "± 0.1372138956778187"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 187.90186897913614,
            "unit": "ns",
            "range": "± 2.8143154924103415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 890.0039962132772,
            "unit": "ns",
            "range": "± 4.056637610107421"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.03228450814883,
            "unit": "ns",
            "range": "± 0.4376088062403857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.750528554121653,
            "unit": "ns",
            "range": "± 0.09024678185714058"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.283170913656553,
            "unit": "ns",
            "range": "± 0.012470944725853838"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 33.186952114105225,
            "unit": "ns",
            "range": "± 0.16407061293646696"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 194.09939201672873,
            "unit": "ns",
            "range": "± 0.10412807434774231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9382056519389153,
            "unit": "ns",
            "range": "± 0.0016200059434338303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1052425876259804,
            "unit": "ns",
            "range": "± 0.003609244175637884"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0314395216604073,
            "unit": "ns",
            "range": "± 0.01583384652187167"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.334298943479856,
            "unit": "ns",
            "range": "± 0.09619708301244116"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5628007103999457,
            "unit": "ns",
            "range": "± 0.017076524553236303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.814494378864765,
            "unit": "ns",
            "range": "± 0.04591952738774066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.501639912525814,
            "unit": "ns",
            "range": "± 0.5621063378208431"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.943692944943905,
            "unit": "ns",
            "range": "± 0.005656961133682602"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 30.651508311430614,
            "unit": "ns",
            "range": "± 0.7362851725034493"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 655.059983253479,
            "unit": "ns",
            "range": "± 0.5135323121583775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 85.78111497561137,
            "unit": "ns",
            "range": "± 5.35842769543823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5169.332344055176,
            "unit": "ns",
            "range": "± 63.80990201999919"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 575.7948293685913,
            "unit": "ns",
            "range": "± 25.802271501751136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47511.53917439779,
            "unit": "ns",
            "range": "± 183.25678759014522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 33.181620428959526,
            "unit": "ns",
            "range": "± 0.39672809305397577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 50.446121434370674,
            "unit": "ns",
            "range": "± 0.15626096476487084"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 29.456015070279438,
            "unit": "ns",
            "range": "± 0.4361818619089953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 177.32667716344199,
            "unit": "ns",
            "range": "± 1.9300668579985045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 80.80769942204158,
            "unit": "ns",
            "range": "± 0.3450099140744085"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 118.33064428965251,
            "unit": "ns",
            "range": "± 2.004448961462607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 351.8439048131307,
            "unit": "ns",
            "range": "± 2.9418736777401193"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 526.4594122568766,
            "unit": "ns",
            "range": "± 2.478461148789647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 272.21985896428424,
            "unit": "ns",
            "range": "± 10.137694603622021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1589.9707520802815,
            "unit": "ns",
            "range": "± 38.35737007214979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 470.1195596059163,
            "unit": "ns",
            "range": "± 3.0547244482300284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1060.7907676696777,
            "unit": "ns",
            "range": "± 14.877509169693148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5481.101117451985,
            "unit": "ns",
            "range": "± 70.09158600525912"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6144.663302103679,
            "unit": "ns",
            "range": "± 169.5863709775635"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3513.1812756856284,
            "unit": "ns",
            "range": "± 48.95883253531714"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 21572.2177734375,
            "unit": "ns",
            "range": "± 251.55133700981182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6183.9001388549805,
            "unit": "ns",
            "range": "± 70.3317032982144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8100.10173034668,
            "unit": "ns",
            "range": "± 209.91750960806795"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795697834435,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 70.95471411943436,
            "unit": "ns",
            "range": "± 2.1900168504213644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2538.4805539449058,
            "unit": "ns",
            "range": "± 40.42792406084172"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 74.53004997968674,
            "unit": "ns",
            "range": "± 1.7222500622185217"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2663.912986755371,
            "unit": "ns",
            "range": "± 36.47176649785437"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 91.8773450255394,
            "unit": "ns",
            "range": "± 0.6914951555823236"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 61.81764809290568,
            "unit": "ns",
            "range": "± 0.48083802804447856"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 57.51640043656031,
            "unit": "ns",
            "range": "± 0.31725221054247277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 55.73207067449888,
            "unit": "ns",
            "range": "± 0.5805904285994167"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 20.558093388875324,
            "unit": "ns",
            "range": "± 0.1537944823565117"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 68.18866689999898,
            "unit": "ns",
            "range": "± 0.6151365617223707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 65.43618516127269,
            "unit": "ns",
            "range": "± 0.1998331660807106"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 586.4216928482056,
            "unit": "ns",
            "range": "± 2.2619304040817"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 588.8238229751587,
            "unit": "ns",
            "range": "± 3.5105663740312756"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 98.90129103263219,
            "unit": "ns",
            "range": "± 9.122511778501535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 654.9426981608073,
            "unit": "ns",
            "range": "± 3.3349479745805644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 725.398894627889,
            "unit": "ns",
            "range": "± 2.817687667982012"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 9037.43692525228,
            "unit": "ns",
            "range": "± 13.052251853757626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 9235.473571777344,
            "unit": "ns",
            "range": "± 89.20502800771894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 810.7253383000692,
            "unit": "ns",
            "range": "± 25.099713025806263"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 10111.390686035156,
            "unit": "ns",
            "range": "± 27.340740524401514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 10818.183965047201,
            "unit": "ns",
            "range": "± 59.98750585092889"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.275545643021663,
            "unit": "ns",
            "range": "± 0.0020818663315354496"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.5627568823595842,
            "unit": "ns",
            "range": "± 0.0015792972377696624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.2876412657399972,
            "unit": "ns",
            "range": "± 0.013658624468692851"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.7480391214291254,
            "unit": "ns",
            "range": "± 0.007153700194983288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.874235838651657,
            "unit": "ns",
            "range": "± 0.07912829949835921"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.212269153594971,
            "unit": "ns",
            "range": "± 0.001629462943223855"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.8500429630279542,
            "unit": "ns",
            "range": "± 0.004853319224181936"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.415491621653239,
            "unit": "ns",
            "range": "± 0.013446411883020724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.8819987659454346,
            "unit": "ns",
            "range": "± 0.0029842225605350636"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.586507674853007,
            "unit": "ns",
            "range": "± 0.004430768002542007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.6846790568033854,
            "unit": "ns",
            "range": "± 0.006696216141924742"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.2275465761820477,
            "unit": "ns",
            "range": "± 0.015922531575118477"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4107936299641928,
            "unit": "ns",
            "range": "± 0.0006011961191117174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 56.573491970698036,
            "unit": "ns",
            "range": "± 0.1369699651864118"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.8638622538248698,
            "unit": "ns",
            "range": "± 0.0006748624652995238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 35.64244153102239,
            "unit": "ns",
            "range": "± 0.4151014059331796"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.879717035929362,
            "unit": "ns",
            "range": "± 0.0026840190918621136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.8750510470072429,
            "unit": "ns",
            "range": "± 0.0025411537485579283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.8788711153666178,
            "unit": "ns",
            "range": "± 0.0016681616310195982"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8842915608088174,
            "unit": "ns",
            "range": "± 0.005841213392726475"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.8841652097702027,
            "unit": "ns",
            "range": "± 0.0012938975161887628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 15.612473130226135,
            "unit": "ns",
            "range": "± 0.033110365441003695"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 203.4937527179718,
            "unit": "ns",
            "range": "± 2.060081193588083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1001.3910236358643,
            "unit": "ns",
            "range": "± 9.816587304494334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.625385920206707,
            "unit": "ns",
            "range": "± 0.3366647204675319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 14.065071324507395,
            "unit": "ns",
            "range": "± 0.14001209361487407"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.247298310200373,
            "unit": "ns",
            "range": "± 0.09361135703679715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 21.50057136019071,
            "unit": "ns",
            "range": "± 0.016384772729032177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 165.59405891100565,
            "unit": "ns",
            "range": "± 1.0691513833257138"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.904736090451479,
            "unit": "ns",
            "range": "± 0.012530881258297131"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.9890865236520767,
            "unit": "ns",
            "range": "± 0.014192459660782883"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.275944155951341,
            "unit": "ns",
            "range": "± 0.004198343483858732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.880663335323334,
            "unit": "ns",
            "range": "± 0.0693056464819517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.2356606821219127,
            "unit": "ns",
            "range": "± 0.017579712086622713"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0805666682620843,
            "unit": "ns",
            "range": "± 0.0034341641761683377"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.043450007836025,
            "unit": "ns",
            "range": "± 0.06981769464933597"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.0180414766073227,
            "unit": "ns",
            "range": "± 0.001679488011956969"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 32.28276004393896,
            "unit": "ns",
            "range": "± 1.000294011604507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 636.0002603530884,
            "unit": "ns",
            "range": "± 0.8948626505965638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 120.520339012146,
            "unit": "ns",
            "range": "± 1.1280525584953833"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4755.068720499675,
            "unit": "ns",
            "range": "± 11.771271807564691"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 1001.5253095626831,
            "unit": "ns",
            "range": "± 7.367934030188664"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 49153.01330566406,
            "unit": "ns",
            "range": "± 310.45194470526656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 54.85054417451223,
            "unit": "ns",
            "range": "± 0.6062127729192777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 59.617650389671326,
            "unit": "ns",
            "range": "± 0.49941591596140567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 36.73632883032163,
            "unit": "ns",
            "range": "± 0.14307796108447207"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 185.51311588287354,
            "unit": "ns",
            "range": "± 0.367075014867855"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 84.64476599295934,
            "unit": "ns",
            "range": "± 0.5348074570563126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 111.05461386839549,
            "unit": "ns",
            "range": "± 0.8568071780822414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 569.1013536453247,
            "unit": "ns",
            "range": "± 1.2895594874430278"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 617.7249170939127,
            "unit": "ns",
            "range": "± 3.42293792525022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 359.64947986602783,
            "unit": "ns",
            "range": "± 2.2524857780308163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1724.6578750610352,
            "unit": "ns",
            "range": "± 2.884706425807597"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 681.0934553146362,
            "unit": "ns",
            "range": "± 0.7998806474018068"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1005.495372136434,
            "unit": "ns",
            "range": "± 3.424438466032587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 8907.844441731771,
            "unit": "ns",
            "range": "± 13.493800809442174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 9163.149164835611,
            "unit": "ns",
            "range": "± 3.9941212805304414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 5175.731661478679,
            "unit": "ns",
            "range": "± 56.761225750340934"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 22470.62397257487,
            "unit": "ns",
            "range": "± 228.4327927524719"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 9354.801930745443,
            "unit": "ns",
            "range": "± 47.737641426294125"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 13334.80534362793,
            "unit": "ns",
            "range": "± 161.39887135129948"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795783619429,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 69.42914293209712,
            "unit": "ns",
            "range": "± 1.490634715775472"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2048.216687520345,
            "unit": "ns",
            "range": "± 68.33367571682909"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 74.59373289346695,
            "unit": "ns",
            "range": "± 1.4944227154565186"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2150.2616539001465,
            "unit": "ns",
            "range": "± 45.935837694665075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 95.95872006813686,
            "unit": "ns",
            "range": "± 0.6445719036706957"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.408195197582245,
            "unit": "ns",
            "range": "± 2.89794906557865"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.048791786034904,
            "unit": "ns",
            "range": "± 2.1610230583929066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 36.2019289235274,
            "unit": "ns",
            "range": "± 0.2476172729278812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.168290754159292,
            "unit": "ns",
            "range": "± 0.17597305028906954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 55.17662260929743,
            "unit": "ns",
            "range": "± 0.24811349310536274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 52.14669166008631,
            "unit": "ns",
            "range": "± 2.807378682180656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 384.5021120707194,
            "unit": "ns",
            "range": "± 0.6688407246464907"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 381.4003146489461,
            "unit": "ns",
            "range": "± 1.1381007153641647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 47.23729354143143,
            "unit": "ns",
            "range": "± 1.2838541709351863"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 444.5356397628784,
            "unit": "ns",
            "range": "± 1.0406876108495278"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 529.7364422480265,
            "unit": "ns",
            "range": "± 1.5227121456999457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5392.344741821289,
            "unit": "ns",
            "range": "± 30.36960891831737"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5741.440149943034,
            "unit": "ns",
            "range": "± 39.86256052824914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 608.1616102059683,
            "unit": "ns",
            "range": "± 112.1632680980675"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6504.930898030599,
            "unit": "ns",
            "range": "± 61.86305294378474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7084.681444803874,
            "unit": "ns",
            "range": "± 22.81055075085987"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.9072011299431324,
            "unit": "ns",
            "range": "± 0.018983794529111246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.184431403875351,
            "unit": "ns",
            "range": "± 0.01746950840429762"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3866178939739863,
            "unit": "ns",
            "range": "± 0.053600759235681694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.241267232845227,
            "unit": "ns",
            "range": "± 0.04952007363951935"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.581437374154726,
            "unit": "ns",
            "range": "± 0.12382185135739657"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6141462669372557,
            "unit": "ns",
            "range": "± 0.0010279051759489448"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4988667488098146,
            "unit": "ns",
            "range": "± 0.006241752941112481"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.890452476501465,
            "unit": "ns",
            "range": "± 0.03716808973280635"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9429265127182007,
            "unit": "ns",
            "range": "± 0.005104378074787577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6309490518569946,
            "unit": "ns",
            "range": "± 0.0016914749218846505"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.7995348180135091,
            "unit": "ns",
            "range": "± 0.0006172988289903866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3074636866251628,
            "unit": "ns",
            "range": "± 0.0006445370950705652"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8758182042439784,
            "unit": "ns",
            "range": "± 0.023804743669567523"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 52.67661120494207,
            "unit": "ns",
            "range": "± 0.16518363297771207"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6370582338968913,
            "unit": "ns",
            "range": "± 0.0074910664039237115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.01353154579798,
            "unit": "ns",
            "range": "± 0.2203154754641819"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9504279699325563,
            "unit": "ns",
            "range": "± 0.00021407067120411325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9444299875895182,
            "unit": "ns",
            "range": "± 0.0046214399703861184"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6298790168762207,
            "unit": "ns",
            "range": "± 0.00022433117798134494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9488337853749593,
            "unit": "ns",
            "range": "± 0.005840308027179551"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9519479306538899,
            "unit": "ns",
            "range": "± 0.01729851500486902"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.214636445045471,
            "unit": "ns",
            "range": "± 0.026732752415275417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 181.48903139432272,
            "unit": "ns",
            "range": "± 1.063965024539569"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 904.959324836731,
            "unit": "ns",
            "range": "± 35.30530164942668"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.14975353082021,
            "unit": "ns",
            "range": "± 0.1179422409966051"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.82431518038114,
            "unit": "ns",
            "range": "± 0.1671706802884298"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.278278271357218,
            "unit": "ns",
            "range": "± 0.01062281591449677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.2804057598114,
            "unit": "ns",
            "range": "± 0.3092466005319116"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.60636067390442,
            "unit": "ns",
            "range": "± 0.5788609383622401"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9468407854437828,
            "unit": "ns",
            "range": "± 0.009411131348703942"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1280862167477608,
            "unit": "ns",
            "range": "± 0.021427058149984888"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0200684281686943,
            "unit": "ns",
            "range": "± 0.003405269837454449"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.791056225697199,
            "unit": "ns",
            "range": "± 0.2918232618277741"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5494041442871094,
            "unit": "ns",
            "range": "± 0.006978918146495797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.738960161805153,
            "unit": "ns",
            "range": "± 0.005347915173512759"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.304328322410583,
            "unit": "ns",
            "range": "± 0.07568744660547133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9456108659505844,
            "unit": "ns",
            "range": "± 0.004198349380938787"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 33.51025273402532,
            "unit": "ns",
            "range": "± 0.24404390479307522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 653.7255716323853,
            "unit": "ns",
            "range": "± 6.779260817585139"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 91.65140104293823,
            "unit": "ns",
            "range": "± 2.1196029229010915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4819.858558654785,
            "unit": "ns",
            "range": "± 39.22705811424991"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 469.96061086654663,
            "unit": "ns",
            "range": "± 15.181687262238986"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45257.27167765299,
            "unit": "ns",
            "range": "± 45.96083651583498"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.545346279939015,
            "unit": "ns",
            "range": "± 0.3655047136530018"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 46.721274703741074,
            "unit": "ns",
            "range": "± 0.5432506370605562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 28.133993764718372,
            "unit": "ns",
            "range": "± 0.45230163016690283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 166.10033837954202,
            "unit": "ns",
            "range": "± 1.4646334089974273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 72.1938481926918,
            "unit": "ns",
            "range": "± 2.8404842406543054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 118.18540441989899,
            "unit": "ns",
            "range": "± 9.107018507230473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 356.4961630503337,
            "unit": "ns",
            "range": "± 0.4516049810308508"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 529.8758376439413,
            "unit": "ns",
            "range": "± 3.3958023645631297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 298.87264919281006,
            "unit": "ns",
            "range": "± 3.9071608045720985"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1668.9503396352131,
            "unit": "ns",
            "range": "± 13.024902086570526"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 487.2099796930949,
            "unit": "ns",
            "range": "± 3.947741979867646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1131.4868437449138,
            "unit": "ns",
            "range": "± 8.003401574050912"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5451.178080240886,
            "unit": "ns",
            "range": "± 168.02802533210422"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5804.579971313477,
            "unit": "ns",
            "range": "± 87.39683837426227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3152.0680758158364,
            "unit": "ns",
            "range": "± 20.312374543617384"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18757.364451090496,
            "unit": "ns",
            "range": "± 80.22677732488977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6444.08703104655,
            "unit": "ns",
            "range": "± 189.67309532241933"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7436.085276285808,
            "unit": "ns",
            "range": "± 50.27316785892653"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795867569956,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 50.95575491587321,
            "unit": "ns",
            "range": "± 0.10268986111522369"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1524.7826760609944,
            "unit": "ns",
            "range": "± 34.49324515898785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 50.87863806883494,
            "unit": "ns",
            "range": "± 0.2239419933346638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1664.3774299621582,
            "unit": "ns",
            "range": "± 11.303365803226601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 61.391564865907036,
            "unit": "ns",
            "range": "± 0.4924835202532911"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 44.704880932966866,
            "unit": "ns",
            "range": "± 0.2020141068908192"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.026106039683025,
            "unit": "ns",
            "range": "± 0.12605459512398617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 29.124459971984226,
            "unit": "ns",
            "range": "± 2.37914874169516"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 11.824898466467857,
            "unit": "ns",
            "range": "± 0.3009298327109682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 40.57502103845278,
            "unit": "ns",
            "range": "± 0.42794627749851866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 39.37599832812945,
            "unit": "ns",
            "range": "± 0.2657360077102977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 280.4600224494934,
            "unit": "ns",
            "range": "± 1.2263968245407564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 279.5287567774455,
            "unit": "ns",
            "range": "± 2.262835021955749"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 30.42700199286143,
            "unit": "ns",
            "range": "± 0.3511763779359482"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 347.12953186035156,
            "unit": "ns",
            "range": "± 4.831433583517235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 433.90934864679974,
            "unit": "ns",
            "range": "± 1.3460370990703199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4450.3955815633135,
            "unit": "ns",
            "range": "± 284.6506945589571"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4440.420061747233,
            "unit": "ns",
            "range": "± 34.91620307957619"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 298.08331298828125,
            "unit": "ns",
            "range": "± 3.09125778077545"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5190.246340433757,
            "unit": "ns",
            "range": "± 88.3197038447554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5814.822196960449,
            "unit": "ns",
            "range": "± 13.990779998586182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.5043566425641378,
            "unit": "ns",
            "range": "± 0.011092657672975967"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7617137680451075,
            "unit": "ns",
            "range": "± 0.01425018463063498"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.41632571009298164,
            "unit": "ns",
            "range": "± 0.0036544490726061795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9050684720277786,
            "unit": "ns",
            "range": "± 0.0054123869256188836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.457679683963457,
            "unit": "ns",
            "range": "± 0.06361010086685452"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2246669031778974,
            "unit": "ns",
            "range": "± 0.016616906271435323"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.9312912457784017,
            "unit": "ns",
            "range": "± 0.02387268411073009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4742098553975427,
            "unit": "ns",
            "range": "± 0.01059364463296163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7913591667811075,
            "unit": "ns",
            "range": "± 0.0032774511008770283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5514171978632608,
            "unit": "ns",
            "range": "± 0.0012762377000814153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.5850157782236736,
            "unit": "ns",
            "range": "± 0.00039016425375505665"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.3588503913879393,
            "unit": "ns",
            "range": "± 0.0012154627784940189"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4811099967956545,
            "unit": "ns",
            "range": "± 0.018089515552185617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.34987868865331,
            "unit": "ns",
            "range": "± 0.17526653694629715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5518826128641764,
            "unit": "ns",
            "range": "± 0.003800312328004614"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.26688543955485,
            "unit": "ns",
            "range": "± 0.15690933532623205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7393337834676107,
            "unit": "ns",
            "range": "± 0.004716233043915977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7392312075297038,
            "unit": "ns",
            "range": "± 0.002118900736728738"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5522628555297852,
            "unit": "ns",
            "range": "± 0.00024407402654042456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8314295485814412,
            "unit": "ns",
            "range": "± 0.0011661716331493027"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.693058661778768,
            "unit": "ns",
            "range": "± 0.0006122628229091371"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.00998868048191,
            "unit": "ns",
            "range": "± 0.04691101497961274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 159.5770557721456,
            "unit": "ns",
            "range": "± 0.580304173586737"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 796.7381547292074,
            "unit": "ns",
            "range": "± 6.526469779685661"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.628385961055756,
            "unit": "ns",
            "range": "± 0.08844116277464864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.567784781257311,
            "unit": "ns",
            "range": "± 0.004108523703041456"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.136110002795855,
            "unit": "ns",
            "range": "± 0.011419882460757527"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.396943241357803,
            "unit": "ns",
            "range": "± 0.076787583558854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 122.50351556142171,
            "unit": "ns",
            "range": "± 0.949541905212876"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.7067676161726315,
            "unit": "ns",
            "range": "± 0.1303238093911465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.6193831339478493,
            "unit": "ns",
            "range": "± 0.007667384265658136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7251459372540315,
            "unit": "ns",
            "range": "± 0.0026174389984994694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 11.229687829812368,
            "unit": "ns",
            "range": "± 0.05808481140976187"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0963841527700424,
            "unit": "ns",
            "range": "± 0.008472956438534181"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.699427748719851,
            "unit": "ns",
            "range": "± 0.002973308033018812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 16.739138613144558,
            "unit": "ns",
            "range": "± 0.11004673988996307"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.505589430530866,
            "unit": "ns",
            "range": "± 0.021303785093243544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 20.52816954255104,
            "unit": "ns",
            "range": "± 0.1958987146151374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 418.35146554311115,
            "unit": "ns",
            "range": "± 1.8510605482936586"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 51.003023813168205,
            "unit": "ns",
            "range": "± 0.3591540793909704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3298.3913192749023,
            "unit": "ns",
            "range": "± 15.663892181620188"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 353.03557952245075,
            "unit": "ns",
            "range": "± 8.619181156758872"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 29985.408192952473,
            "unit": "ns",
            "range": "± 397.90720888528165"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 29.70668097337087,
            "unit": "ns",
            "range": "± 0.011665001327050591"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 37.62964743375778,
            "unit": "ns",
            "range": "± 0.05796552233352735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 20.482989112536114,
            "unit": "ns",
            "range": "± 0.04397314788195953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 143.452521721522,
            "unit": "ns",
            "range": "± 2.168745074613663"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 53.818908751010895,
            "unit": "ns",
            "range": "± 0.5934673431667199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 65.28461853663127,
            "unit": "ns",
            "range": "± 0.5351200090563409"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 259.5970748265584,
            "unit": "ns",
            "range": "± 0.5891174091086591"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 387.66556708017987,
            "unit": "ns",
            "range": "± 2.1350636602206134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 177.78500048319498,
            "unit": "ns",
            "range": "± 0.09076128010778037"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1254.44225247701,
            "unit": "ns",
            "range": "± 33.28928439238353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 329.2540078163147,
            "unit": "ns",
            "range": "± 0.3204306195234089"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 418.3953261375427,
            "unit": "ns",
            "range": "± 1.3605781357080728"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4036.509078979492,
            "unit": "ns",
            "range": "± 7.939263009259075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4622.308888753255,
            "unit": "ns",
            "range": "± 17.692110680906197"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2497.7723910013833,
            "unit": "ns",
            "range": "± 21.078122696707744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 16398.091908772785,
            "unit": "ns",
            "range": "± 532.824143062739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 4843.451993306478,
            "unit": "ns",
            "range": "± 21.699394397557345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6214.874170939128,
            "unit": "ns",
            "range": "± 30.874351304636175"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1795954566027,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 28.968485713005066,
            "unit": "ns",
            "range": "± 0.15794441165662593"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1169.0794146855671,
            "unit": "ns",
            "range": "± 15.995567748870265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 32.62431428829829,
            "unit": "ns",
            "range": "± 0.4680483004290459"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1175.3536084493,
            "unit": "ns",
            "range": "± 18.51579238999205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 35.555083314577736,
            "unit": "ns",
            "range": "± 0.4695261434432416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 29.66044318675995,
            "unit": "ns",
            "range": "± 0.5062487218153537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 19.65324804186821,
            "unit": "ns",
            "range": "± 0.8552361879687019"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 22.242179423570633,
            "unit": "ns",
            "range": "± 0.3834111046291501"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 9.351792280872663,
            "unit": "ns",
            "range": "± 0.14499819234292738"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 36.626439332962036,
            "unit": "ns",
            "range": "± 0.7597157081929943"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 29.2933247089386,
            "unit": "ns",
            "range": "± 0.1361807031251422"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 232.696204662323,
            "unit": "ns",
            "range": "± 2.46275398329971"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 237.0517187913259,
            "unit": "ns",
            "range": "± 12.251177613859378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 25.851119329531986,
            "unit": "ns",
            "range": "± 0.543504585982514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 284.9723693529765,
            "unit": "ns",
            "range": "± 5.643249585193771"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 334.24310239156085,
            "unit": "ns",
            "range": "± 5.436876912101869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4826.9871164957685,
            "unit": "ns",
            "range": "± 244.9214995588375"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 3367.6227785746255,
            "unit": "ns",
            "range": "± 49.80601635659024"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 301.9224557876587,
            "unit": "ns",
            "range": "± 11.569459318108882"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3811.4135246276855,
            "unit": "ns",
            "range": "± 16.871846790829455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4755.971071879069,
            "unit": "ns",
            "range": "± 21.350373598677535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.02702411264181137,
            "unit": "ns",
            "range": "± 0.025570131931863502"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.2867597434669733,
            "unit": "ns",
            "range": "± 0.004317039548010002"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.4033637388298909,
            "unit": "ns",
            "range": "± 0.006277869412623201"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 7.699147919813792,
            "unit": "ns",
            "range": "± 0.4351518572507606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4710637499491372,
            "unit": "ns",
            "range": "± 0.0035522736144363216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4365815289815267,
            "unit": "ns",
            "range": "± 0.010646241615543894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.6285466213226318,
            "unit": "ns",
            "range": "± 0.028058068358455424"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5674993597666423,
            "unit": "ns",
            "range": "± 0.00920417917206913"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.3865669760704041,
            "unit": "ns",
            "range": "± 0.005564465926929941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.1013304144541423,
            "unit": "ns",
            "range": "± 0.0029386137961086765"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.5042355372111003,
            "unit": "ns",
            "range": "± 0.009305857336637573"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.6080713933308919,
            "unit": "ns",
            "range": "± 0.009682693346389097"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 28.8921022216479,
            "unit": "ns",
            "range": "± 0.1088207378233078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.29060957686106365,
            "unit": "ns",
            "range": "± 0.0004000993867465156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 19.03222206234932,
            "unit": "ns",
            "range": "± 0.23951440242201025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5182501309712728,
            "unit": "ns",
            "range": "± 0.007337184704083057"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5105414965947469,
            "unit": "ns",
            "range": "± 0.0020942221574888334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.49140297110875447,
            "unit": "ns",
            "range": "± 0.002987691527225849"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.6164438927968343,
            "unit": "ns",
            "range": "± 0.004141744479519279"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6594744513829549,
            "unit": "ns",
            "range": "± 0.0007213526305378744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.875250458717346,
            "unit": "ns",
            "range": "± 0.10429107197322035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 113.98341186841328,
            "unit": "ns",
            "range": "± 4.201645017207822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 680.2884956995646,
            "unit": "ns",
            "range": "± 2.3696443465101753"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.2605249385039,
            "unit": "ns",
            "range": "± 0.35994392814616033"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.900724217295647,
            "unit": "ns",
            "range": "± 0.04344260324009161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.482555722196897,
            "unit": "ns",
            "range": "± 0.09396690877458241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 20.284668306509655,
            "unit": "ns",
            "range": "± 0.3790935410699688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 88.30811222394307,
            "unit": "ns",
            "range": "± 1.3598883979236387"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.8255252912640572,
            "unit": "ns",
            "range": "± 0.008214381945945285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.8081871494650841,
            "unit": "ns",
            "range": "± 0.010101198762918458"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.1937874723225832,
            "unit": "ns",
            "range": "± 0.03981089755326334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 8.030501370628675,
            "unit": "ns",
            "range": "± 0.31175416968080494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.0525860053797562,
            "unit": "ns",
            "range": "± 0.0332367483481648"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.1105161358912785,
            "unit": "ns",
            "range": "± 0.007409385617974036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 14.655705153942108,
            "unit": "ns",
            "range": "± 0.18927245083088104"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 0.952710268398126,
            "unit": "ns",
            "range": "± 0.015381192922220588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 17.835185786088307,
            "unit": "ns",
            "range": "± 0.7249157203912553"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 349.80399481455487,
            "unit": "ns",
            "range": "± 4.512446088807205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 54.876330176989235,
            "unit": "ns",
            "range": "± 1.1510131884000614"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2694.6144943237305,
            "unit": "ns",
            "range": "± 97.72338575921096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 445.0088671048482,
            "unit": "ns",
            "range": "± 17.40041234574049"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 25765.13594563802,
            "unit": "ns",
            "range": "± 796.2598653014282"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 20.732392569382984,
            "unit": "ns",
            "range": "± 1.2499227851511028"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 26.950676878293354,
            "unit": "ns",
            "range": "± 0.5110750197993018"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 18.03323577841123,
            "unit": "ns",
            "range": "± 0.2844891722885389"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 117.28759102026622,
            "unit": "ns",
            "range": "± 4.290428547618076"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 40.761612355709076,
            "unit": "ns",
            "range": "± 0.320438075041812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 50.123063703378044,
            "unit": "ns",
            "range": "± 0.7477454062310027"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 211.97204478581747,
            "unit": "ns",
            "range": "± 2.4375759263860606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 268.9428579012553,
            "unit": "ns",
            "range": "± 4.827604872834927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 142.82727980613708,
            "unit": "ns",
            "range": "± 0.29309445086924785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 989.3495686848959,
            "unit": "ns",
            "range": "± 69.19062467042421"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 286.05941279729205,
            "unit": "ns",
            "range": "± 2.9653955820961495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 370.24030113220215,
            "unit": "ns",
            "range": "± 12.492268435554072"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3693.7804565429688,
            "unit": "ns",
            "range": "± 74.80629302783997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5056.167879740397,
            "unit": "ns",
            "range": "± 441.5764211892301"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2318.21763865153,
            "unit": "ns",
            "range": "± 21.423321432518158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 14320.91722869873,
            "unit": "ns",
            "range": "± 72.85338007714601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3925.9021746317544,
            "unit": "ns",
            "range": "± 6.322077980723282"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 5448.363784790039,
            "unit": "ns",
            "range": "± 137.87111906202475"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796047397854,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 53.95884491999944,
            "unit": "ns",
            "range": "± 0.8391001127071153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1549.3912925720215,
            "unit": "ns",
            "range": "± 13.99407750805092"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 54.80807519952456,
            "unit": "ns",
            "range": "± 0.9008608649395359"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1644.8991813659668,
            "unit": "ns",
            "range": "± 23.365589580555962"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 63.89257878065109,
            "unit": "ns",
            "range": "± 0.06294619758748275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 47.76253745953242,
            "unit": "ns",
            "range": "± 0.276328050160105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.99796136220296,
            "unit": "ns",
            "range": "± 0.48053057521074144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 29.18781317273776,
            "unit": "ns",
            "range": "± 0.2736548031750147"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 12.658225854237875,
            "unit": "ns",
            "range": "± 0.2614205350520694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 44.74720363815626,
            "unit": "ns",
            "range": "± 0.8988159724777866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 41.045289039611816,
            "unit": "ns",
            "range": "± 0.15048066541440255"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 289.57081667582196,
            "unit": "ns",
            "range": "± 0.6049133163967808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 301.8539964358012,
            "unit": "ns",
            "range": "± 10.418254684465088"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 32.230837186177574,
            "unit": "ns",
            "range": "± 0.5697701507488772"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 392.17056735356647,
            "unit": "ns",
            "range": "± 2.01581732305901"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 461.12893533706665,
            "unit": "ns",
            "range": "± 1.5398121563114562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4745.079541524251,
            "unit": "ns",
            "range": "± 245.20235050408047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4673.126238505046,
            "unit": "ns",
            "range": "± 48.80257946847813"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 323.64525413513184,
            "unit": "ns",
            "range": "± 7.908692840670044"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5345.138580322266,
            "unit": "ns",
            "range": "± 39.4963175098214"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 6199.520510355632,
            "unit": "ns",
            "range": "± 130.3561800139995"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.49730892727772397,
            "unit": "ns",
            "range": "± 0.0018539820329730487"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7515798347691695,
            "unit": "ns",
            "range": "± 0.0027742012995420257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.4014600707838933,
            "unit": "ns",
            "range": "± 0.010562161599467138"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9126012250781059,
            "unit": "ns",
            "range": "± 0.010229463882750117"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.530395408471426,
            "unit": "ns",
            "range": "± 0.11001153232439374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2086772473653156,
            "unit": "ns",
            "range": "± 0.00048303867292411604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.9154201164245606,
            "unit": "ns",
            "range": "± 0.0005601109167398976"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4636806042989097,
            "unit": "ns",
            "range": "± 0.0010114950040887522"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7938394435246785,
            "unit": "ns",
            "range": "± 0.011877378688588748"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5531733140945434,
            "unit": "ns",
            "range": "± 0.0038042155328112696"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.5850769297281901,
            "unit": "ns",
            "range": "± 0.0007454127287852007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.363870952606201,
            "unit": "ns",
            "range": "± 0.005814708507074684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.488196559906006,
            "unit": "ns",
            "range": "± 0.023778579563529925"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.876222451527916,
            "unit": "ns",
            "range": "± 0.21860251757184548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5518246485392253,
            "unit": "ns",
            "range": "± 0.002146686973864516"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.387868881225586,
            "unit": "ns",
            "range": "± 0.3485126897289681"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7391242475509644,
            "unit": "ns",
            "range": "± 0.004158618588975823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7363595304489136,
            "unit": "ns",
            "range": "± 0.0006231330609397578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5525876846313477,
            "unit": "ns",
            "range": "± 0.0003010476319315805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8345299936930338,
            "unit": "ns",
            "range": "± 0.008279837687601679"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6925478938420614,
            "unit": "ns",
            "range": "± 0.0010404448225138545"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.078772882620493,
            "unit": "ns",
            "range": "± 0.08340006369600415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 158.2711329460144,
            "unit": "ns",
            "range": "± 1.0210260517958714"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 752.8097407023112,
            "unit": "ns",
            "range": "± 19.485369860529083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.728190898895264,
            "unit": "ns",
            "range": "± 0.24920875985249688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.66877976556619,
            "unit": "ns",
            "range": "± 0.060832132437684476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.156014695763588,
            "unit": "ns",
            "range": "± 0.04190929833048158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.311744530995686,
            "unit": "ns",
            "range": "± 0.13045495166999022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 124.2180684407552,
            "unit": "ns",
            "range": "± 0.9010525461105162"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.6083380927642186,
            "unit": "ns",
            "range": "± 0.004527773060120236"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.607477826376756,
            "unit": "ns",
            "range": "± 0.0019525135802096229"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7313685901463032,
            "unit": "ns",
            "range": "± 0.005384550289594929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 11.041503970821699,
            "unit": "ns",
            "range": "± 0.22429582999892034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0822988065580526,
            "unit": "ns",
            "range": "± 0.0010780836322763086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.445526900390784,
            "unit": "ns",
            "range": "± 0.0384095357821182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.927750011285145,
            "unit": "ns",
            "range": "± 0.298863107032789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.6483044922351837,
            "unit": "ns",
            "range": "± 0.034176225695524164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 20.586748679478962,
            "unit": "ns",
            "range": "± 0.22876401722297465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 418.45317029953003,
            "unit": "ns",
            "range": "± 4.317569387158073"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 56.69892044862112,
            "unit": "ns",
            "range": "± 3.984803360015397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3541.8211301167808,
            "unit": "ns",
            "range": "± 115.49612100330754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 414.1841890017192,
            "unit": "ns",
            "range": "± 20.775637897369684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 30957.02960205078,
            "unit": "ns",
            "range": "± 216.36398360450315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.798662692308426,
            "unit": "ns",
            "range": "± 1.448876459153146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 38.46896051367124,
            "unit": "ns",
            "range": "± 0.7770806640115224"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 21.206831564505894,
            "unit": "ns",
            "range": "± 0.13163027306533592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 144.32106844584146,
            "unit": "ns",
            "range": "± 0.8631382233238724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 55.7742229004701,
            "unit": "ns",
            "range": "± 0.7988417483151828"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 66.1477060119311,
            "unit": "ns",
            "range": "± 0.7012266108381315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 285.0444057782491,
            "unit": "ns",
            "range": "± 4.048649799310024"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 406.0108609199524,
            "unit": "ns",
            "range": "± 12.169666823305683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 182.4145712852478,
            "unit": "ns",
            "range": "± 3.430391403383393"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1333.5368556976318,
            "unit": "ns",
            "range": "± 53.9360004945568"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 340.57906754811603,
            "unit": "ns",
            "range": "± 1.280651062307908"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 422.9578106403351,
            "unit": "ns",
            "range": "± 2.115121748027013"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4257.691116333008,
            "unit": "ns",
            "range": "± 162.08505539256592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4804.001101175944,
            "unit": "ns",
            "range": "± 22.868933045512435"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2633.8842900594077,
            "unit": "ns",
            "range": "± 13.849263846256896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18734.265889485676,
            "unit": "ns",
            "range": "± 299.45280432354633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5003.99336496989,
            "unit": "ns",
            "range": "± 55.53321194679768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6371.444887797038,
            "unit": "ns",
            "range": "± 137.35591017523953"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796160632716,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 63.48516712586085,
            "unit": "ns",
            "range": "± 0.9075124763308153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1860.1656951904297,
            "unit": "ns",
            "range": "± 56.15483707817853"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 74.50695999463399,
            "unit": "ns",
            "range": "± 0.7729694985231031"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1999.1774864196777,
            "unit": "ns",
            "range": "± 10.342674725692877"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 80.40562099218369,
            "unit": "ns",
            "range": "± 0.9872594200162476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 60.17598386605581,
            "unit": "ns",
            "range": "± 0.33965715382045847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 42.04491523901621,
            "unit": "ns",
            "range": "± 0.33269059881672974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 39.64016412695249,
            "unit": "ns",
            "range": "± 0.32063922872325923"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 16.486407846212387,
            "unit": "ns",
            "range": "± 0.5766597165355102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 58.67626017332077,
            "unit": "ns",
            "range": "± 0.11274043365693102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 54.78723426659902,
            "unit": "ns",
            "range": "± 0.41478189271709354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 405.66347853342694,
            "unit": "ns",
            "range": "± 1.5683670827532818"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 404.3322262763977,
            "unit": "ns",
            "range": "± 4.399209654266956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 49.12560491760572,
            "unit": "ns",
            "range": "± 0.3970791808859172"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 471.83167394002277,
            "unit": "ns",
            "range": "± 5.748763423983319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 558.5073563257853,
            "unit": "ns",
            "range": "± 4.563946358957647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5657.307484944661,
            "unit": "ns",
            "range": "± 141.50807047334874"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6120.993673960368,
            "unit": "ns",
            "range": "± 59.634307382067774"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 566.798282623291,
            "unit": "ns",
            "range": "± 29.09913694784309"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6684.645370483398,
            "unit": "ns",
            "range": "± 24.616189413267794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7517.021169026692,
            "unit": "ns",
            "range": "± 17.567751263212433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.902975811312596,
            "unit": "ns",
            "range": "± 0.014118491411688193"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1731160519023736,
            "unit": "ns",
            "range": "± 0.016893558452905157"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3575979955494404,
            "unit": "ns",
            "range": "± 0.02119680766027389"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2124575103322666,
            "unit": "ns",
            "range": "± 0.009668141217135525"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.485548496246338,
            "unit": "ns",
            "range": "± 0.10340276656316244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6189710439046223,
            "unit": "ns",
            "range": "± 0.008777114918343452"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5109603563944503,
            "unit": "ns",
            "range": "± 0.016496890338944113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.867466004689535,
            "unit": "ns",
            "range": "± 0.023040208309214816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9469904187520344,
            "unit": "ns",
            "range": "± 0.000465225117072157"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6296703952153524,
            "unit": "ns",
            "range": "± 0.003277127841211758"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8039647000630694,
            "unit": "ns",
            "range": "± 0.008639302985479078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3080724690755208,
            "unit": "ns",
            "range": "± 0.0017918676745012601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.867990692138672,
            "unit": "ns",
            "range": "± 0.01732527183730194"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 57.72998321056366,
            "unit": "ns",
            "range": "± 0.17776176394201043"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6327431793212891,
            "unit": "ns",
            "range": "± 0.007238234146374102"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.10836903254191,
            "unit": "ns",
            "range": "± 0.8149972872607927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9483666728337606,
            "unit": "ns",
            "range": "± 0.002849077329073143"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.947039626121521,
            "unit": "ns",
            "range": "± 0.0035364238368254205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6305984274546305,
            "unit": "ns",
            "range": "± 0.0014769950705655268"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9488550446828206,
            "unit": "ns",
            "range": "± 0.004778896576271242"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9432403608957927,
            "unit": "ns",
            "range": "± 0.0035950154954594244"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.246492346127829,
            "unit": "ns",
            "range": "± 0.029203836793070273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 199.85439546902975,
            "unit": "ns",
            "range": "± 3.4663084500761587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 907.0403550465902,
            "unit": "ns",
            "range": "± 2.166207328240178"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.120593160390854,
            "unit": "ns",
            "range": "± 0.10663578733096898"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.857238531112671,
            "unit": "ns",
            "range": "± 0.24844195547991182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.415412957469622,
            "unit": "ns",
            "range": "± 0.11598361092864767"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 34.05544247229894,
            "unit": "ns",
            "range": "± 0.07950659012591067"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.31167538960776,
            "unit": "ns",
            "range": "± 0.42728239415504626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9025040107468765,
            "unit": "ns",
            "range": "± 0.008261475213190926"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.107669308781624,
            "unit": "ns",
            "range": "± 0.0008918638013113668"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0296542880435784,
            "unit": "ns",
            "range": "± 0.01341063396335047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.22763999303182,
            "unit": "ns",
            "range": "± 0.06277494144409324"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.550112093488375,
            "unit": "ns",
            "range": "± 0.007587692074944956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.716211905082067,
            "unit": "ns",
            "range": "± 0.0021509656362617255"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.794612685839336,
            "unit": "ns",
            "range": "± 0.4380053549229227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 3.0360081866383553,
            "unit": "ns",
            "range": "± 0.15153623674160616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 29.671330372492474,
            "unit": "ns",
            "range": "± 0.8233087931367505"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 620.3494348526001,
            "unit": "ns",
            "range": "± 4.1037178221023405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 77.02546274662018,
            "unit": "ns",
            "range": "± 0.6262294554899271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 5115.721079508464,
            "unit": "ns",
            "range": "± 71.23953755148615"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 530.9001375834147,
            "unit": "ns",
            "range": "± 25.249965821721908"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47170.00134277344,
            "unit": "ns",
            "range": "± 333.48756479085785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 37.45909916361173,
            "unit": "ns",
            "range": "± 0.5194035635211118"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 71.14491198460262,
            "unit": "ns",
            "range": "± 0.3296649221550373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 30.00946533679962,
            "unit": "ns",
            "range": "± 0.7497434952669634"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 171.4049338499705,
            "unit": "ns",
            "range": "± 0.7833301134605414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 73.01893639564514,
            "unit": "ns",
            "range": "± 0.6820514691582328"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 111.83536879221599,
            "unit": "ns",
            "range": "± 1.0399775944539609"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 342.7025357882182,
            "unit": "ns",
            "range": "± 4.223182189984875"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 611.5134070714315,
            "unit": "ns",
            "range": "± 2.3827819307989064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 265.8576374053955,
            "unit": "ns",
            "range": "± 4.564323099415741"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1524.9076124827068,
            "unit": "ns",
            "range": "± 3.515709976804041"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 456.50087451934814,
            "unit": "ns",
            "range": "± 1.176650025629428"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1005.0991128285726,
            "unit": "ns",
            "range": "± 3.339548081573816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5373.930188496907,
            "unit": "ns",
            "range": "± 29.604238904075185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6178.447402954102,
            "unit": "ns",
            "range": "± 46.0563915894889"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3466.944574991862,
            "unit": "ns",
            "range": "± 54.69130435801347"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 20213.470545450848,
            "unit": "ns",
            "range": "± 446.63644282484626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6145.45570119222,
            "unit": "ns",
            "range": "± 95.77964844711771"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8231.006362915039,
            "unit": "ns",
            "range": "± 263.71935858862093"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796265741849,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 66.103750705719,
            "unit": "ns",
            "range": "± 0.1481311383085794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1922.0040766398113,
            "unit": "ns",
            "range": "± 58.996706205265546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 66.18473094701767,
            "unit": "ns",
            "range": "± 0.29282794999477424"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2106.4128926595054,
            "unit": "ns",
            "range": "± 79.8087483465095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 80.40513984362285,
            "unit": "ns",
            "range": "± 0.3111174466192623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.91904864708582,
            "unit": "ns",
            "range": "± 0.19180109590787578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 39.248201628526054,
            "unit": "ns",
            "range": "± 0.5279102221417297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 35.36512021223704,
            "unit": "ns",
            "range": "± 0.3936714762410486"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.40437047680219,
            "unit": "ns",
            "range": "± 0.09731357627511705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 55.66581400235494,
            "unit": "ns",
            "range": "± 0.5447357326858341"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 50.272595673799515,
            "unit": "ns",
            "range": "± 0.06398673020029384"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 427.33393891652423,
            "unit": "ns",
            "range": "± 2.2734562260347038"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 370.0983346303304,
            "unit": "ns",
            "range": "± 3.6745281843392164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 39.79825439055761,
            "unit": "ns",
            "range": "± 0.2321184305326663"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 459.7024416923523,
            "unit": "ns",
            "range": "± 1.8541827299107665"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 567.1847403844198,
            "unit": "ns",
            "range": "± 2.5461835698764963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5502.15774790446,
            "unit": "ns",
            "range": "± 14.971585778869445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5750.293896993001,
            "unit": "ns",
            "range": "± 43.68453622425174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 384.6527172724406,
            "unit": "ns",
            "range": "± 4.017459314023953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6637.5374806722,
            "unit": "ns",
            "range": "± 19.768327292614874"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7505.003720601399,
            "unit": "ns",
            "range": "± 44.996740616209685"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.6416817816595236,
            "unit": "ns",
            "range": "± 0.002556265479646129"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.7706525673468907,
            "unit": "ns",
            "range": "± 0.008406783516705338"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.5502360239624977,
            "unit": "ns",
            "range": "± 0.009156140964449635"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.1844364156325657,
            "unit": "ns",
            "range": "± 0.019234385783537863"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.60935927927494,
            "unit": "ns",
            "range": "± 0.0752121433355839"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.8499638964335126,
            "unit": "ns",
            "range": "± 0.0037251942842717583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4837130012512207,
            "unit": "ns",
            "range": "± 0.020903792531800393"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 3.1870248209635417,
            "unit": "ns",
            "range": "± 0.016753060263943274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 1.0145204257965088,
            "unit": "ns",
            "range": "± 0.0007710823768090643"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.7110752337773641,
            "unit": "ns",
            "range": "± 0.001031759887681622"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 2.0621388155619305,
            "unit": "ns",
            "range": "± 0.017375900520425036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.051424193064372,
            "unit": "ns",
            "range": "± 0.011157559291492508"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 3.1771306737263996,
            "unit": "ns",
            "range": "± 0.002620004162227009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 52.79868002732595,
            "unit": "ns",
            "range": "± 0.05343560368084904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.7227945874532063,
            "unit": "ns",
            "range": "± 0.004242594940713827"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 42.920474330584206,
            "unit": "ns",
            "range": "± 0.06963436348064984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9620366013844808,
            "unit": "ns",
            "range": "± 0.008334021448732768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9576807486216227,
            "unit": "ns",
            "range": "± 0.004749730622831699"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.7132935682932535,
            "unit": "ns",
            "range": "± 0.00010523224555556754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0774629383087158,
            "unit": "ns",
            "range": "± 0.010263077907847118"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.0645847199757894,
            "unit": "ns",
            "range": "± 0.0017052807125666185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 16.910304715236027,
            "unit": "ns",
            "range": "± 0.008043964611895518"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 193.73937122027078,
            "unit": "ns",
            "range": "± 0.8493234756766566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 900.1487938563029,
            "unit": "ns",
            "range": "± 2.6700241204108144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 23.991781403621037,
            "unit": "ns",
            "range": "± 0.10063201029416843"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 15.025271574656168,
            "unit": "ns",
            "range": "± 0.12204163115194337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.79078902800878,
            "unit": "ns",
            "range": "± 0.0075920278109440735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 31.879544615745544,
            "unit": "ns",
            "range": "± 0.03851060849773963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 159.10332051912943,
            "unit": "ns",
            "range": "± 1.0415546354155476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.8522247523069382,
            "unit": "ns",
            "range": "± 0.0015854578305057303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.0766209910313287,
            "unit": "ns",
            "range": "± 0.005381996221996386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.9524896504978339,
            "unit": "ns",
            "range": "± 0.01718286586079769"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.722786645094553,
            "unit": "ns",
            "range": "± 0.0760936343265088"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.7178960790236792,
            "unit": "ns",
            "range": "± 0.03147495524092941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.176113910973072,
            "unit": "ns",
            "range": "± 0.04213860372358683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 21.79941804210345,
            "unit": "ns",
            "range": "± 0.25483749235124953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.7834831687311332,
            "unit": "ns",
            "range": "± 0.03970681214393124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 26.110784143209457,
            "unit": "ns",
            "range": "± 0.3264559013641064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 540.9998146692911,
            "unit": "ns",
            "range": "± 2.1368502592916125"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 69.77168482542038,
            "unit": "ns",
            "range": "± 1.5513681473421335"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4459.836667378743,
            "unit": "ns",
            "range": "± 32.62872650209776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 476.26366027196246,
            "unit": "ns",
            "range": "± 16.54564540856881"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 39104.01096598307,
            "unit": "ns",
            "range": "± 117.05289133911684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 38.460816860198975,
            "unit": "ns",
            "range": "± 0.055992937186347715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 46.72187932332357,
            "unit": "ns",
            "range": "± 0.29119415365428686"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 26.86323618888855,
            "unit": "ns",
            "range": "± 0.13042227368043932"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 191.79013665517172,
            "unit": "ns",
            "range": "± 0.8363860935347841"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 71.42672818899155,
            "unit": "ns",
            "range": "± 1.949180709979114"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 98.70317826668422,
            "unit": "ns",
            "range": "± 0.8935382404948258"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 344.20214287439984,
            "unit": "ns",
            "range": "± 3.6307264929865966"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 524.1451009114584,
            "unit": "ns",
            "range": "± 4.452468591543647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 231.46598108609518,
            "unit": "ns",
            "range": "± 1.1006544623674106"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1603.1312071482341,
            "unit": "ns",
            "range": "± 20.098201168284284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 428.336625734965,
            "unit": "ns",
            "range": "± 0.37855980117454086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 565.116218884786,
            "unit": "ns",
            "range": "± 3.343763869405493"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5424.306241353353,
            "unit": "ns",
            "range": "± 4.753826156124656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6024.473495483398,
            "unit": "ns",
            "range": "± 42.7332185863117"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3264.933411916097,
            "unit": "ns",
            "range": "± 43.799029338227285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 22092.371124267578,
            "unit": "ns",
            "range": "± 802.0638295656806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6367.340932210286,
            "unit": "ns",
            "range": "± 29.26505908716726"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8202.640909830729,
            "unit": "ns",
            "range": "± 97.0161013255675"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796359140386,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 29.474732100963593,
            "unit": "ns",
            "range": "± 0.9570689152895613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1200.2779223124187,
            "unit": "ns",
            "range": "± 47.70597906010999"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 32.28899363676707,
            "unit": "ns",
            "range": "± 1.0479615761392882"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1290.3862291971843,
            "unit": "ns",
            "range": "± 12.516354923255955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 37.507897992928825,
            "unit": "ns",
            "range": "± 0.8125731505468274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 27.162496715784073,
            "unit": "ns",
            "range": "± 1.5267343812463858"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 18.1115576227506,
            "unit": "ns",
            "range": "± 0.3434880360329775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 19.95124281446139,
            "unit": "ns",
            "range": "± 0.4211944201428724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 8.323862572511038,
            "unit": "ns",
            "range": "± 0.05928969547914314"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 28.824423044919968,
            "unit": "ns",
            "range": "± 0.5709392063095673"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 26.31581871708234,
            "unit": "ns",
            "range": "± 0.12549516841588998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 199.89975682894388,
            "unit": "ns",
            "range": "± 5.23422171572346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 203.3571536540985,
            "unit": "ns",
            "range": "± 8.615437823431863"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 24.755149960517883,
            "unit": "ns",
            "range": "± 0.837338551607653"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 257.59282207489014,
            "unit": "ns",
            "range": "± 4.106196865282803"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 323.8631998697917,
            "unit": "ns",
            "range": "± 2.6184300098221254"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4539.970512390137,
            "unit": "ns",
            "range": "± 44.672637048594275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 2899.088570912679,
            "unit": "ns",
            "range": "± 15.14980059721656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 236.27588073412576,
            "unit": "ns",
            "range": "± 13.130392380260082"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3511.207852681478,
            "unit": "ns",
            "range": "± 44.933599163453756"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 3926.250851949056,
            "unit": "ns",
            "range": "± 61.29961030992191"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.012933211401104927,
            "unit": "ns",
            "range": "± 0.014420775288678375"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.28599757701158524,
            "unit": "ns",
            "range": "± 0.037172085404318954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.40883608162403107,
            "unit": "ns",
            "range": "± 0.024683633984369815"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.148117996752262,
            "unit": "ns",
            "range": "± 0.29526282467571807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.3821243050893148,
            "unit": "ns",
            "range": "± 0.011973754178945134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.3595598087310792,
            "unit": "ns",
            "range": "± 0.01166256094637427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.5290175247192384,
            "unit": "ns",
            "range": "± 0.027516454174289946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5367389907836914,
            "unit": "ns",
            "range": "± 0.0007349985842814372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.36366154972712206,
            "unit": "ns",
            "range": "± 0.0054170461972250245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.0832017822265625,
            "unit": "ns",
            "range": "± 0.032173966072316776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.4482876688639326,
            "unit": "ns",
            "range": "± 0.018862020568734945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.5912145233154298,
            "unit": "ns",
            "range": "± 0.0366885668442645"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 27.77697413166364,
            "unit": "ns",
            "range": "± 0.23931966666858862"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.2909633053143819,
            "unit": "ns",
            "range": "± 0.002953326311069763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 19.419328292210896,
            "unit": "ns",
            "range": "± 0.7396957218929394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5154548756281535,
            "unit": "ns",
            "range": "± 0.003123015850210174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5115301863352457,
            "unit": "ns",
            "range": "± 0.005886368634683029"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.46186227957407633,
            "unit": "ns",
            "range": "± 0.005940436907271897"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.5748152243296305,
            "unit": "ns",
            "range": "± 0.007958224691637351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6210359601974488,
            "unit": "ns",
            "range": "± 0.010290279665815657"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.659717351198196,
            "unit": "ns",
            "range": "± 0.2678666898947425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 99.7259517510732,
            "unit": "ns",
            "range": "± 2.263225443040319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 682.1545162200928,
            "unit": "ns",
            "range": "± 16.683815623302948"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 14.988827049732208,
            "unit": "ns",
            "range": "± 0.20478836604304718"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.268723378578822,
            "unit": "ns",
            "range": "± 0.08212803624944434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.225648080309232,
            "unit": "ns",
            "range": "± 0.1744718144884524"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 19.92977864543597,
            "unit": "ns",
            "range": "± 0.14491113822175633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 80.67598156134288,
            "unit": "ns",
            "range": "± 0.5556225577954105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.714901514351368,
            "unit": "ns",
            "range": "± 0.011103121151997625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.8581069782376289,
            "unit": "ns",
            "range": "± 0.02287665390152051"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.13659665547311306,
            "unit": "ns",
            "range": "± 0.004537576604033716"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 7.855005333820979,
            "unit": "ns",
            "range": "± 0.052237337214333296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.093262587984403,
            "unit": "ns",
            "range": "± 0.011541055355257427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 0.9762013840178648,
            "unit": "ns",
            "range": "± 0.029804035942946946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 13.108533094326654,
            "unit": "ns",
            "range": "± 0.2780410459267194"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 0.8261166711648306,
            "unit": "ns",
            "range": "± 0.00905187534235604"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 15.118517935276031,
            "unit": "ns",
            "range": "± 0.2481655052343268"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 309.2489709854126,
            "unit": "ns",
            "range": "± 1.0633679491228567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 43.94137924909592,
            "unit": "ns",
            "range": "± 2.4335200447860346"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2420.5030810038247,
            "unit": "ns",
            "range": "± 39.75205462877864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 328.7137098312378,
            "unit": "ns",
            "range": "± 24.998330137285965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 22651.669403076172,
            "unit": "ns",
            "range": "± 195.70012409942004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 16.849336196978886,
            "unit": "ns",
            "range": "± 0.40795454623351296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 29.11594147483508,
            "unit": "ns",
            "range": "± 0.4513264483861517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 14.574712435404459,
            "unit": "ns",
            "range": "± 0.177767576305978"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 102.82484026749928,
            "unit": "ns",
            "range": "± 2.45987122731647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 39.84781829516093,
            "unit": "ns",
            "range": "± 0.34211186373888347"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 48.20161132017771,
            "unit": "ns",
            "range": "± 0.26094368058502837"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 193.32507252693176,
            "unit": "ns",
            "range": "± 3.3328321329257173"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 302.2295681635539,
            "unit": "ns",
            "range": "± 5.21202432465592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 121.3761974175771,
            "unit": "ns",
            "range": "± 1.169606359798914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 842.0345239639282,
            "unit": "ns",
            "range": "± 4.283956713349709"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 238.09796794255575,
            "unit": "ns",
            "range": "± 4.743273014490203"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 276.9561613400777,
            "unit": "ns",
            "range": "± 1.6090959097513107"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3440.6340128580728,
            "unit": "ns",
            "range": "± 152.08435651064343"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 3578.7382431030273,
            "unit": "ns",
            "range": "± 168.9941847692607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2323.4384422302246,
            "unit": "ns",
            "range": "± 88.36636942962089"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 11379.88680521647,
            "unit": "ns",
            "range": "± 212.04583327762276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3299.26585261027,
            "unit": "ns",
            "range": "± 141.01414273462512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 3724.982550303141,
            "unit": "ns",
            "range": "± 53.313934487494926"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796473111772,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 29.842176914215088,
            "unit": "ns",
            "range": "± 0.2774365413995788"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1269.5726273854573,
            "unit": "ns",
            "range": "± 18.268360724601582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 34.53043021758398,
            "unit": "ns",
            "range": "± 1.7214433075592348"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1253.8266703287761,
            "unit": "ns",
            "range": "± 22.11271934995382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 36.85420564810435,
            "unit": "ns",
            "range": "± 0.3825496471966061"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 26.80541291832924,
            "unit": "ns",
            "range": "± 0.4205985271106526"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 19.319200942913692,
            "unit": "ns",
            "range": "± 0.5816755414464116"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 20.668776134649914,
            "unit": "ns",
            "range": "± 0.48657920260481935"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 8.912120431661606,
            "unit": "ns",
            "range": "± 0.11586203947436588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 32.8611064751943,
            "unit": "ns",
            "range": "± 0.18270973152320466"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 28.697326183319092,
            "unit": "ns",
            "range": "± 0.034052427746956195"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 215.31454380353293,
            "unit": "ns",
            "range": "± 4.011301803156032"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 208.59303204218546,
            "unit": "ns",
            "range": "± 4.115149933338196"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 24.024763991435368,
            "unit": "ns",
            "range": "± 1.3091585464318578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 273.70346848169964,
            "unit": "ns",
            "range": "± 5.968142033781607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 321.5322160720825,
            "unit": "ns",
            "range": "± 3.2518309960271825"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4380.900848388672,
            "unit": "ns",
            "range": "± 121.23379089959718"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 2781.4504941304526,
            "unit": "ns",
            "range": "± 27.045774138362145"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 237.33283734321594,
            "unit": "ns",
            "range": "± 4.21562243329372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3397.735407511393,
            "unit": "ns",
            "range": "± 67.86611913525347"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4432.582814534505,
            "unit": "ns",
            "range": "± 160.94302980287452"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.007416148980458577,
            "unit": "ns",
            "range": "± 0.0038829447202094226"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.2716500150660674,
            "unit": "ns",
            "range": "± 0.012307379792891768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.0012256621072689693,
            "unit": "ns",
            "range": "± 0.00212290904270179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.42614181463917095,
            "unit": "ns",
            "range": "± 0.035218349132900034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.608357340097427,
            "unit": "ns",
            "range": "± 0.13126305043061368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4305887145996092,
            "unit": "ns",
            "range": "± 0.01099966942346876"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4327979119618732,
            "unit": "ns",
            "range": "± 0.008564613519333077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.645674383799235,
            "unit": "ns",
            "range": "± 0.012900828575536209"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.561439087231954,
            "unit": "ns",
            "range": "± 0.002805993970926375"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.3896640933354696,
            "unit": "ns",
            "range": "± 0.0032766155002508126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.1241292848587034,
            "unit": "ns",
            "range": "± 0.014236288483940318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.4860371475219727,
            "unit": "ns",
            "range": "± 0.008494262968361527"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.59302100054423,
            "unit": "ns",
            "range": "± 0.005820906800261537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 28.297529478867848,
            "unit": "ns",
            "range": "± 0.25874803445205646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.3580518528620402,
            "unit": "ns",
            "range": "± 0.0006033828636942134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 19.99905550479889,
            "unit": "ns",
            "range": "± 0.754314044140235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5240519495010375,
            "unit": "ns",
            "range": "± 0.0016858008584787086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5426778287887574,
            "unit": "ns",
            "range": "± 0.005973260092840523"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.4922215493520101,
            "unit": "ns",
            "range": "± 0.0074903406588643605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.6120113789240519,
            "unit": "ns",
            "range": "± 0.002629026311323953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6511615575154622,
            "unit": "ns",
            "range": "± 0.0008400656127462721"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 9.130376468102137,
            "unit": "ns",
            "range": "± 0.03471128947488141"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 104.8537175655365,
            "unit": "ns",
            "range": "± 1.054742148865308"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 672.7499380111694,
            "unit": "ns",
            "range": "± 17.67651378755094"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.286030173301697,
            "unit": "ns",
            "range": "± 0.1945459539636"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.910839969913165,
            "unit": "ns",
            "range": "± 0.03381717476592818"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.53718675673008,
            "unit": "ns",
            "range": "± 0.04806482684633049"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 20.73518302043279,
            "unit": "ns",
            "range": "± 0.09942776186468683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 86.87349967161815,
            "unit": "ns",
            "range": "± 0.3755798347014891"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.7753998165329298,
            "unit": "ns",
            "range": "± 0.0061719726200427285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.0608996885518234,
            "unit": "ns",
            "range": "± 0.00880124903582807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.1671055449793736,
            "unit": "ns",
            "range": "± 0.0031051851884266388"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 9.080803170800209,
            "unit": "ns",
            "range": "± 0.1414885897971359"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.1492883103589218,
            "unit": "ns",
            "range": "± 0.0528537176189277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.1237754461665947,
            "unit": "ns",
            "range": "± 0.010769021508847499"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 14.810875475406647,
            "unit": "ns",
            "range": "± 0.10009944335452092"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.0485813568035762,
            "unit": "ns",
            "range": "± 0.13325835982610168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 18.393948942422867,
            "unit": "ns",
            "range": "± 0.2372262846210218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 362.7584204673767,
            "unit": "ns",
            "range": "± 2.7162294086313628"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 61.01389941573143,
            "unit": "ns",
            "range": "± 4.74111209319213"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2852.355307261149,
            "unit": "ns",
            "range": "± 69.13352206542555"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 487.45922740300495,
            "unit": "ns",
            "range": "± 68.0318187520787"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 25988.922505696613,
            "unit": "ns",
            "range": "± 909.4073639224731"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 20.06235858798027,
            "unit": "ns",
            "range": "± 0.4625683676842264"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 26.12499936421712,
            "unit": "ns",
            "range": "± 0.0635876269067813"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 16.87558638056119,
            "unit": "ns",
            "range": "± 0.682490802544732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 118.26810999711354,
            "unit": "ns",
            "range": "± 0.5895106693169864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 46.5870478550593,
            "unit": "ns",
            "range": "± 1.1574075147466807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 57.0103662610054,
            "unit": "ns",
            "range": "± 1.0113289604522049"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 241.80592544873556,
            "unit": "ns",
            "range": "± 4.982549140597389"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 283.68359835942584,
            "unit": "ns",
            "range": "± 1.1114745606812355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 138.53316489855447,
            "unit": "ns",
            "range": "± 1.2056092757419616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 998.3385594685873,
            "unit": "ns",
            "range": "± 39.66487508773108"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 276.49079354604083,
            "unit": "ns",
            "range": "± 8.211729129867562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 329.00636434555054,
            "unit": "ns",
            "range": "± 10.61615867190976"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3677.718608856201,
            "unit": "ns",
            "range": "± 269.4147098029923"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4809.7412109375,
            "unit": "ns",
            "range": "± 177.40167998919566"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2742.76645787557,
            "unit": "ns",
            "range": "± 29.175247155579704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 13101.63921101888,
            "unit": "ns",
            "range": "± 510.15442530010347"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3766.6557896931968,
            "unit": "ns",
            "range": "± 29.216692583339945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 4702.947125752767,
            "unit": "ns",
            "range": "± 455.61937247096904"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796559312271,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 65.82900573809941,
            "unit": "ns",
            "range": "± 0.36856529500516444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1942.6643892923992,
            "unit": "ns",
            "range": "± 18.917564317581036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 67.01209296782811,
            "unit": "ns",
            "range": "± 0.3435993308174564"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2188.178049723307,
            "unit": "ns",
            "range": "± 70.60120162864463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 86.66838365793228,
            "unit": "ns",
            "range": "± 1.0639012405488215"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.32314099868139,
            "unit": "ns",
            "range": "± 0.03883397649660711"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 41.419923981030784,
            "unit": "ns",
            "range": "± 2.76145712598379"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 36.9723753730456,
            "unit": "ns",
            "range": "± 0.07501569333006218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 15.180074950059256,
            "unit": "ns",
            "range": "± 0.09753229212073372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 55.71415897210439,
            "unit": "ns",
            "range": "± 1.1653473721873413"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 51.40849163134893,
            "unit": "ns",
            "range": "± 0.3718885951994357"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 438.9437282880147,
            "unit": "ns",
            "range": "± 4.065517592939239"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 370.56781069437665,
            "unit": "ns",
            "range": "± 4.493822712949823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 40.19258681933085,
            "unit": "ns",
            "range": "± 0.6146976913217042"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 476.548791885376,
            "unit": "ns",
            "range": "± 2.074604519632289"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 575.7716960906982,
            "unit": "ns",
            "range": "± 6.890063594046613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5768.177247365315,
            "unit": "ns",
            "range": "± 65.56546426668548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5933.214098612468,
            "unit": "ns",
            "range": "± 42.14841097966475"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 430.3707462946574,
            "unit": "ns",
            "range": "± 11.606024169382241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7041.683980305989,
            "unit": "ns",
            "range": "± 27.965521860551302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7902.902572631836,
            "unit": "ns",
            "range": "± 15.687710424097249"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.6620400932927927,
            "unit": "ns",
            "range": "± 0.017866382528846977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.9785466827452183,
            "unit": "ns",
            "range": "± 0.008852439926751738"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.534771766513586,
            "unit": "ns",
            "range": "± 0.0062127194133440675"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.176017618427674,
            "unit": "ns",
            "range": "± 0.029721550347155283"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.067345375816027,
            "unit": "ns",
            "range": "± 0.046767246050248394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.8478619448343916,
            "unit": "ns",
            "range": "± 0.002788417484151829"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.4813495559692385,
            "unit": "ns",
            "range": "± 0.004317582328238264"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 3.1814058685302733,
            "unit": "ns",
            "range": "± 0.00390771310537435"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 1.015100882212321,
            "unit": "ns",
            "range": "± 0.0006300796102024478"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.7124412453969319,
            "unit": "ns",
            "range": "± 0.004286484351791709"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 2.047883694966634,
            "unit": "ns",
            "range": "± 0.0018329520898259803"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.055863328297933,
            "unit": "ns",
            "range": "± 0.01370811498110192"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 3.1958936538696285,
            "unit": "ns",
            "range": "± 0.0263723025553291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 54.96257382631302,
            "unit": "ns",
            "range": "± 0.14444978371765546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.7129652649561563,
            "unit": "ns",
            "range": "± 0.0018156688473119611"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.58650100231171,
            "unit": "ns",
            "range": "± 0.4485475789929164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9586030165354411,
            "unit": "ns",
            "range": "± 0.00042409737064197297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9519687054951985,
            "unit": "ns",
            "range": "± 0.0011494702829472087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.7159967578252155,
            "unit": "ns",
            "range": "± 0.004285041555211314"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0725885168711347,
            "unit": "ns",
            "range": "± 0.009440340378972605"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.0807080116271974,
            "unit": "ns",
            "range": "± 0.01577162552989745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 16.782998422781628,
            "unit": "ns",
            "range": "± 0.02629501027281181"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 198.09114503860474,
            "unit": "ns",
            "range": "± 0.5629359924400773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 925.2728837331136,
            "unit": "ns",
            "range": "± 2.1038216276447312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 23.92898776133855,
            "unit": "ns",
            "range": "± 0.005870765165107764"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 14.991081645091375,
            "unit": "ns",
            "range": "± 0.05326249107268304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.807533785700798,
            "unit": "ns",
            "range": "± 0.008220165299970557"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 32.614853382110596,
            "unit": "ns",
            "range": "± 0.14417809670349416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 159.3350337346395,
            "unit": "ns",
            "range": "± 2.8860305146076204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 2.0991387913624444,
            "unit": "ns",
            "range": "± 0.0007006285036260071"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.430750789741675,
            "unit": "ns",
            "range": "± 0.002876202424157819"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.9393563543756803,
            "unit": "ns",
            "range": "± 0.003086842182352733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.01751900712649,
            "unit": "ns",
            "range": "± 0.1324030939027956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.719914307196935,
            "unit": "ns",
            "range": "± 0.04916291566285939"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.524603947997093,
            "unit": "ns",
            "range": "± 0.03507486785847856"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.22740227977435,
            "unit": "ns",
            "range": "± 0.5359922038574872"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.614007870356242,
            "unit": "ns",
            "range": "± 0.038179529263226895"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 26.43447198967139,
            "unit": "ns",
            "range": "± 0.4494803295416961"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 563.4081438382467,
            "unit": "ns",
            "range": "± 1.1369058143694095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 72.37677506605785,
            "unit": "ns",
            "range": "± 1.0484381316134568"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4595.59064356486,
            "unit": "ns",
            "range": "± 62.71652793534324"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 548.9517513910929,
            "unit": "ns",
            "range": "± 19.456557361978316"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 39599.275065104164,
            "unit": "ns",
            "range": "± 313.17843503436757"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 40.30824764569601,
            "unit": "ns",
            "range": "± 0.29603995290016843"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 47.746539215246834,
            "unit": "ns",
            "range": "± 0.13678820464505356"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.35723810394605,
            "unit": "ns",
            "range": "± 0.2019582366156771"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 181.94117347399393,
            "unit": "ns",
            "range": "± 4.205433733247724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 74.18108157316844,
            "unit": "ns",
            "range": "± 0.6654212667549725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 86.21725328763326,
            "unit": "ns",
            "range": "± 0.23844187789821003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 359.7575445175171,
            "unit": "ns",
            "range": "± 1.111648025070361"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 535.2911907831827,
            "unit": "ns",
            "range": "± 6.0009659708402525"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 236.42612401644388,
            "unit": "ns",
            "range": "± 0.6599619687631983"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1623.6717535654705,
            "unit": "ns",
            "range": "± 8.7449223220624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 438.49108759562176,
            "unit": "ns",
            "range": "± 5.302619705958822"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 593.274733543396,
            "unit": "ns",
            "range": "± 9.597024246357176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5447.04314549764,
            "unit": "ns",
            "range": "± 40.47617066226679"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6265.296897888184,
            "unit": "ns",
            "range": "± 57.96448519047451"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3406.273857116699,
            "unit": "ns",
            "range": "± 50.29401820891269"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 23315.331573486328,
            "unit": "ns",
            "range": "± 156.54697675903444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6629.560188293457,
            "unit": "ns",
            "range": "± 35.24910812038235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8670.949681599936,
            "unit": "ns",
            "range": "± 103.92348993753883"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796651499693,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 63.70984752972921,
            "unit": "ns",
            "range": "± 1.5114220304347743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2012.7018648783367,
            "unit": "ns",
            "range": "± 119.65184082169394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 63.46798555056254,
            "unit": "ns",
            "range": "± 0.3961171819743509"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2006.0374857584636,
            "unit": "ns",
            "range": "± 28.861718248980157"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 77.30286846558253,
            "unit": "ns",
            "range": "± 1.8689139022956034"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.365742444992065,
            "unit": "ns",
            "range": "± 0.2432567230080486"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 37.43244538704554,
            "unit": "ns",
            "range": "± 0.4414421579609877"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 39.397686183452606,
            "unit": "ns",
            "range": "± 0.8811345717632275"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.965006093184153,
            "unit": "ns",
            "range": "± 0.4932874982556953"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 57.48704060912132,
            "unit": "ns",
            "range": "± 0.786331881196016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 52.08563721179962,
            "unit": "ns",
            "range": "± 0.5338840111983227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 395.0296325683594,
            "unit": "ns",
            "range": "± 7.793896245867821"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 383.75784667332965,
            "unit": "ns",
            "range": "± 2.2396208306647036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 46.5839829047521,
            "unit": "ns",
            "range": "± 0.3399205740620601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 445.2329525947571,
            "unit": "ns",
            "range": "± 0.8802236514998806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 532.6258563995361,
            "unit": "ns",
            "range": "± 4.778484975110295"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5416.877624511719,
            "unit": "ns",
            "range": "± 52.40371068762041"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5928.27746073405,
            "unit": "ns",
            "range": "± 51.23154291434213"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 516.8252207438151,
            "unit": "ns",
            "range": "± 24.921404897201633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 7146.833272298177,
            "unit": "ns",
            "range": "± 200.11145796130762"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7504.014368693034,
            "unit": "ns",
            "range": "± 197.30031077191336"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8809470968941847,
            "unit": "ns",
            "range": "± 0.001412781109233406"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1652618423104286,
            "unit": "ns",
            "range": "± 0.001069157116951638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.35444441189368564,
            "unit": "ns",
            "range": "± 0.0009036148844946298"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2761619798839092,
            "unit": "ns",
            "range": "± 0.004443040299784479"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.669355685512224,
            "unit": "ns",
            "range": "± 0.38682340192694264"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6216110343933106,
            "unit": "ns",
            "range": "± 0.006466043858039998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.527580228169759,
            "unit": "ns",
            "range": "± 0.02804575954222036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.888395629882812,
            "unit": "ns",
            "range": "± 0.04120198391919314"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9408427279790242,
            "unit": "ns",
            "range": "± 0.0009422959445364691"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6302722390492758,
            "unit": "ns",
            "range": "± 0.0033130182879417915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8075841512680053,
            "unit": "ns",
            "range": "± 0.008310915157460432"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3190176773071287,
            "unit": "ns",
            "range": "± 0.013301351594206066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8688807741800946,
            "unit": "ns",
            "range": "± 0.021389613985359546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 53.63132790724436,
            "unit": "ns",
            "range": "± 0.07579678475687557"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6288549801508586,
            "unit": "ns",
            "range": "± 0.0006684731651340963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 39.402244667212166,
            "unit": "ns",
            "range": "± 0.5549586369378647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9404002297719319,
            "unit": "ns",
            "range": "± 0.0006212735460233821"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9652235781351726,
            "unit": "ns",
            "range": "± 0.00941439643788077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6340033597946167,
            "unit": "ns",
            "range": "± 0.005793308504798293"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9520416730244955,
            "unit": "ns",
            "range": "± 0.0037093587287118225"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9677723744710286,
            "unit": "ns",
            "range": "± 0.0013561598547883853"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.176054418087006,
            "unit": "ns",
            "range": "± 0.010498534902024487"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 194.1612229347229,
            "unit": "ns",
            "range": "± 1.2115381477069287"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 907.8435589472452,
            "unit": "ns",
            "range": "± 5.436362933396532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.05868050456047,
            "unit": "ns",
            "range": "± 0.14390286150351117"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.727510258555412,
            "unit": "ns",
            "range": "± 0.006908799124432823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.307571028669676,
            "unit": "ns",
            "range": "± 0.044634943111971415"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 42.989528020222984,
            "unit": "ns",
            "range": "± 0.1719978300600299"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.02347135543823,
            "unit": "ns",
            "range": "± 0.05404073061300818"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9489623457193375,
            "unit": "ns",
            "range": "± 0.046879193756307176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1059722751379013,
            "unit": "ns",
            "range": "± 0.003626422134079783"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.8934923460086187,
            "unit": "ns",
            "range": "± 0.002192317171275483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.50714960694313,
            "unit": "ns",
            "range": "± 0.004396426760289766"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.515947366754214,
            "unit": "ns",
            "range": "± 0.0029199939222173234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.751138247549534,
            "unit": "ns",
            "range": "± 0.039974781304470755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 25.755707522233326,
            "unit": "ns",
            "range": "± 4.32437744507578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 3.001844714085261,
            "unit": "ns",
            "range": "± 0.03099121850460706"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.62593052784602,
            "unit": "ns",
            "range": "± 0.21184525023411296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 596.9935528437296,
            "unit": "ns",
            "range": "± 1.3460914554387993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 76.82620976368587,
            "unit": "ns",
            "range": "± 1.3943611078664937"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4928.844993591309,
            "unit": "ns",
            "range": "± 15.63827948523246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 477.2908926010132,
            "unit": "ns",
            "range": "± 5.572381204016447"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45568.90797932943,
            "unit": "ns",
            "range": "± 528.3079311585411"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.38441175222397,
            "unit": "ns",
            "range": "± 0.30961205353147236"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 46.93071869015694,
            "unit": "ns",
            "range": "± 0.2941096051701419"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.551364849011104,
            "unit": "ns",
            "range": "± 0.766144107290777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 162.06209739049277,
            "unit": "ns",
            "range": "± 1.4733499815091824"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 68.50908478101094,
            "unit": "ns",
            "range": "± 0.706467765218161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 108.84005626042683,
            "unit": "ns",
            "range": "± 2.4247145641970422"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 332.3260746002197,
            "unit": "ns",
            "range": "± 3.260111631151932"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 590.0210030873617,
            "unit": "ns",
            "range": "± 2.707675749127286"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 255.71065632502237,
            "unit": "ns",
            "range": "± 5.243094875476768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1440.2290776570637,
            "unit": "ns",
            "range": "± 32.20543820125391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 521.1338802973429,
            "unit": "ns",
            "range": "± 5.239066394306789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 933.1586497624716,
            "unit": "ns",
            "range": "± 15.445828104144194"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5057.083936055501,
            "unit": "ns",
            "range": "± 10.3666073734849"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5827.840993245442,
            "unit": "ns",
            "range": "± 13.319151087395355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3232.6319999694824,
            "unit": "ns",
            "range": "± 60.21904179483729"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18971.008544921875,
            "unit": "ns",
            "range": "± 113.39447561501626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6204.252192179362,
            "unit": "ns",
            "range": "± 123.11338591981995"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7993.959854125977,
            "unit": "ns",
            "range": "± 174.80087437999242"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796741193448,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 56.683143854141235,
            "unit": "ns",
            "range": "± 1.92566823535099"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1565.855276743571,
            "unit": "ns",
            "range": "± 39.08865468610943"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 53.34201541543007,
            "unit": "ns",
            "range": "± 0.9580095413148335"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1616.721555074056,
            "unit": "ns",
            "range": "± 15.798835523934768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 66.48650962114334,
            "unit": "ns",
            "range": "± 0.2747428250602145"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 46.906006107727684,
            "unit": "ns",
            "range": "± 0.1359903913461603"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.822500030199688,
            "unit": "ns",
            "range": "± 0.08222009780195998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 27.877640108267467,
            "unit": "ns",
            "range": "± 0.29127618123610777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 12.41194780667623,
            "unit": "ns",
            "range": "± 0.18939565064418956"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 44.97569599747658,
            "unit": "ns",
            "range": "± 0.7056470775513044"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 41.1355504989624,
            "unit": "ns",
            "range": "± 0.1504506189444105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 309.66807587941486,
            "unit": "ns",
            "range": "± 2.2535745489987096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 305.69549719492596,
            "unit": "ns",
            "range": "± 2.744537528709077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 33.05225922664007,
            "unit": "ns",
            "range": "± 0.5553624086590366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 390.3056402206421,
            "unit": "ns",
            "range": "± 7.06705670041111"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 464.6047010421753,
            "unit": "ns",
            "range": "± 2.516814085689896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4872.9982172648115,
            "unit": "ns",
            "range": "± 180.50128714973147"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4786.971870422363,
            "unit": "ns",
            "range": "± 31.55338357865412"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 366.94693994522095,
            "unit": "ns",
            "range": "± 1.0327742367213126"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5523.609349568685,
            "unit": "ns",
            "range": "± 79.91004429194203"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 6121.526262919108,
            "unit": "ns",
            "range": "± 35.09088624518532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.5182793512940407,
            "unit": "ns",
            "range": "± 0.03219204744824163"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7689004552861055,
            "unit": "ns",
            "range": "± 0.011010198125436469"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.42320084013044834,
            "unit": "ns",
            "range": "± 0.01795083551026473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9046903339525064,
            "unit": "ns",
            "range": "± 0.0027956024759873"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.420442819595337,
            "unit": "ns",
            "range": "± 0.08335914666560876"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2230271619160966,
            "unit": "ns",
            "range": "± 0.02502382329041816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.9383093655904133,
            "unit": "ns",
            "range": "± 0.017205794157561537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4784125747680665,
            "unit": "ns",
            "range": "± 0.013525540566684405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7946486619313559,
            "unit": "ns",
            "range": "± 0.007077411222101884"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5536233695348104,
            "unit": "ns",
            "range": "± 0.005038640777542554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.587869358698527,
            "unit": "ns",
            "range": "± 0.005750186066155909"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.367764092763265,
            "unit": "ns",
            "range": "± 0.018029316213640133"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4878457489013672,
            "unit": "ns",
            "range": "± 0.007588839723887128"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 42.47240090370178,
            "unit": "ns",
            "range": "± 0.1770729941320379"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.55306897799174,
            "unit": "ns",
            "range": "± 0.0035361739780245646"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.885308067003887,
            "unit": "ns",
            "range": "± 0.45706928291139476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7355885988871256,
            "unit": "ns",
            "range": "± 0.0011579416126019306"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.7365649468104044,
            "unit": "ns",
            "range": "± 0.0010469670076960892"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5533929039637248,
            "unit": "ns",
            "range": "± 0.0009455634953123937"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8303497943878174,
            "unit": "ns",
            "range": "± 0.0024963347453056096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6969092575709025,
            "unit": "ns",
            "range": "± 0.004276084791547483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.007895588874817,
            "unit": "ns",
            "range": "± 0.07275533951759218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 156.7818861802419,
            "unit": "ns",
            "range": "± 0.18314481128170707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 814.6173709233602,
            "unit": "ns",
            "range": "± 10.682668948762238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.580285569032032,
            "unit": "ns",
            "range": "± 0.016845205637031187"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.570019324620565,
            "unit": "ns",
            "range": "± 0.11043726444391512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.233026678363482,
            "unit": "ns",
            "range": "± 0.0801635285178461"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.395462721586227,
            "unit": "ns",
            "range": "± 0.05299129937587508"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 124.79291192690532,
            "unit": "ns",
            "range": "± 2.979407528734151"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.419126079728206,
            "unit": "ns",
            "range": "± 0.001421753099511606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.6235863293210666,
            "unit": "ns",
            "range": "± 0.01656884205218443"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7915091986457506,
            "unit": "ns",
            "range": "± 0.010137086747515386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.547727684179941,
            "unit": "ns",
            "range": "± 0.051331663985608775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0963040217757225,
            "unit": "ns",
            "range": "± 0.010423438061482007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.69697692245245,
            "unit": "ns",
            "range": "± 0.0012868120825273832"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.54293656349182,
            "unit": "ns",
            "range": "± 0.10064163849303497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.5825365881125133,
            "unit": "ns",
            "range": "± 0.04598528703322245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 21.034703701734543,
            "unit": "ns",
            "range": "± 0.36817968923746325"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 447.24878056844074,
            "unit": "ns",
            "range": "± 1.6231536048145259"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 56.298530876636505,
            "unit": "ns",
            "range": "± 2.89596005558982"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3767.6375427246094,
            "unit": "ns",
            "range": "± 131.98304543222665"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 395.1156144142151,
            "unit": "ns",
            "range": "± 28.52416069363997"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 30643.478429158527,
            "unit": "ns",
            "range": "± 553.183540325582"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 29.857242693503697,
            "unit": "ns",
            "range": "± 0.5637973530621808"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 37.23453731338183,
            "unit": "ns",
            "range": "± 0.36738118024514155"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 20.814782629410427,
            "unit": "ns",
            "range": "± 0.1034554231033228"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 142.8869283994039,
            "unit": "ns",
            "range": "± 4.732657860453813"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 56.354456543922424,
            "unit": "ns",
            "range": "± 0.3186391538071451"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 65.88754437367122,
            "unit": "ns",
            "range": "± 0.2807901819738361"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 265.3845850626628,
            "unit": "ns",
            "range": "± 1.7065004142220421"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 395.2093156178792,
            "unit": "ns",
            "range": "± 4.563582069812976"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 179.53859329223633,
            "unit": "ns",
            "range": "± 0.3018975085277308"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1324.334873199463,
            "unit": "ns",
            "range": "± 7.251011654590492"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 335.6089663505554,
            "unit": "ns",
            "range": "± 2.0951942871626676"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 413.5103410085042,
            "unit": "ns",
            "range": "± 4.074139467384888"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4272.3649978637695,
            "unit": "ns",
            "range": "± 17.992554640115635"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4999.69544728597,
            "unit": "ns",
            "range": "± 102.54115187682302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2676.1735750834146,
            "unit": "ns",
            "range": "± 24.75548372079632"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18155.23729960124,
            "unit": "ns",
            "range": "± 1255.0729120932738"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 4979.138689676921,
            "unit": "ns",
            "range": "± 14.322123999051659"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6409.996190388997,
            "unit": "ns",
            "range": "± 172.59096634448812"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796835962837,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 51.588449478149414,
            "unit": "ns",
            "range": "± 0.11801103478480132"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1628.841084798177,
            "unit": "ns",
            "range": "± 38.513845124058115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 53.231264193852745,
            "unit": "ns",
            "range": "± 0.5689636130847815"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1656.6931215922039,
            "unit": "ns",
            "range": "± 62.73310458049494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 65.44616520404816,
            "unit": "ns",
            "range": "± 1.2841024723705492"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 44.78344480196635,
            "unit": "ns",
            "range": "± 0.3707945180808694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 27.397192925214767,
            "unit": "ns",
            "range": "± 0.46068889242663785"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 31.079974442720413,
            "unit": "ns",
            "range": "± 1.0555038229781004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 12.042050018906593,
            "unit": "ns",
            "range": "± 0.1477005693569003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 42.12244747082392,
            "unit": "ns",
            "range": "± 0.7329685021858626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 39.91431467731794,
            "unit": "ns",
            "range": "± 0.4094656245213528"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 287.60844389597577,
            "unit": "ns",
            "range": "± 1.6774097115199436"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 285.04103803634644,
            "unit": "ns",
            "range": "± 2.990847643287312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 30.99670089284579,
            "unit": "ns",
            "range": "± 0.357433411498042"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 361.42047293980914,
            "unit": "ns",
            "range": "± 8.419407189885721"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 447.53188705444336,
            "unit": "ns",
            "range": "± 1.1441195576242333"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4437.057640075684,
            "unit": "ns",
            "range": "± 150.5303866278739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4550.04035949707,
            "unit": "ns",
            "range": "± 5.940585656810603"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 319.57473214467365,
            "unit": "ns",
            "range": "± 9.685039395445687"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5300.713740030925,
            "unit": "ns",
            "range": "± 59.4178575251333"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5940.595649719238,
            "unit": "ns",
            "range": "± 30.416733615621965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.5115529671311378,
            "unit": "ns",
            "range": "± 0.021368453360783732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7535681985318661,
            "unit": "ns",
            "range": "± 0.0017837386654501368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3663880930592616,
            "unit": "ns",
            "range": "± 0.002521578700469739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.9156640159587065,
            "unit": "ns",
            "range": "± 0.013164398420004738"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 8.730295240879059,
            "unit": "ns",
            "range": "± 0.07141497698745941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.208447987874349,
            "unit": "ns",
            "range": "± 0.001168967567554165"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.92813156636556,
            "unit": "ns",
            "range": "± 0.018935268313096113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4814573974609373,
            "unit": "ns",
            "range": "± 0.020618426193787807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.7893001133600871,
            "unit": "ns",
            "range": "± 0.004374184484617952"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5512068382898966,
            "unit": "ns",
            "range": "± 0.001078586412179089"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.5900328121185303,
            "unit": "ns",
            "range": "± 0.0066431873588603495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.4291323216756187,
            "unit": "ns",
            "range": "± 0.12600329849788763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.485460257212321,
            "unit": "ns",
            "range": "± 0.02515666459927009"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.954580614964165,
            "unit": "ns",
            "range": "± 0.24167755085824214"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5505464763641358,
            "unit": "ns",
            "range": "± 0.0005181289271213617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 31.189554671446484,
            "unit": "ns",
            "range": "± 0.24067954673387984"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7362492434183757,
            "unit": "ns",
            "range": "± 0.0004158509375823232"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.736467545191447,
            "unit": "ns",
            "range": "± 0.0011249331958111436"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5561371113459269,
            "unit": "ns",
            "range": "± 0.00720625736513469"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8427583198547364,
            "unit": "ns",
            "range": "± 0.0032258571397184546"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6957735144297281,
            "unit": "ns",
            "range": "± 0.005298324117984496"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 12.99387731651465,
            "unit": "ns",
            "range": "± 0.012110851805464812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 160.27471391359964,
            "unit": "ns",
            "range": "± 1.7422339042445978"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 803.1934823989868,
            "unit": "ns",
            "range": "± 3.117239525820005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.71609068910281,
            "unit": "ns",
            "range": "± 0.12914884004328417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.582562039295832,
            "unit": "ns",
            "range": "± 0.027543439044875433"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.2092275172472,
            "unit": "ns",
            "range": "± 0.07772352531963773"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 25.22006744146347,
            "unit": "ns",
            "range": "± 0.1615460537203777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 121.81840515136719,
            "unit": "ns",
            "range": "± 0.14260701760349678"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.4312842699388664,
            "unit": "ns",
            "range": "± 0.01677785832251271"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.615049568315347,
            "unit": "ns",
            "range": "± 0.01649978080329935"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.730629738420248,
            "unit": "ns",
            "range": "± 0.009270864485748312"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.69286980231603,
            "unit": "ns",
            "range": "± 0.04353818571111248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0918337677915892,
            "unit": "ns",
            "range": "± 0.00864682842186402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.428480848670006,
            "unit": "ns",
            "range": "± 0.002932150203314992"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.40245359639327,
            "unit": "ns",
            "range": "± 0.10232184858976795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.5919567073384921,
            "unit": "ns",
            "range": "± 0.09367344464630795"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 20.929208079973858,
            "unit": "ns",
            "range": "± 0.11133249837382833"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 433.148282845815,
            "unit": "ns",
            "range": "± 9.623383588912608"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 56.80502835909525,
            "unit": "ns",
            "range": "± 1.7466273869223086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3554.65625,
            "unit": "ns",
            "range": "± 32.14368165356925"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 380.04379081726074,
            "unit": "ns",
            "range": "± 13.582480516882317"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 30403.103769938152,
            "unit": "ns",
            "range": "± 298.3368327690814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 29.603711754083633,
            "unit": "ns",
            "range": "± 0.1334453154338345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 37.15230358640353,
            "unit": "ns",
            "range": "± 0.18255824761962658"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 20.84798686703046,
            "unit": "ns",
            "range": "± 0.08761970322382247"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 151.03964320818582,
            "unit": "ns",
            "range": "± 0.6917117522595899"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 53.54546079039574,
            "unit": "ns",
            "range": "± 1.186121492398319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 64.68312058846156,
            "unit": "ns",
            "range": "± 0.5878753034242001"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 268.69498713811237,
            "unit": "ns",
            "range": "± 4.4404937013903005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 396.8671367963155,
            "unit": "ns",
            "range": "± 1.953843539089189"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 192.19611032803854,
            "unit": "ns",
            "range": "± 4.586134170732131"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1320.4963645935059,
            "unit": "ns",
            "range": "± 16.13066094239914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 338.9974102973938,
            "unit": "ns",
            "range": "± 0.96405104843268"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 445.00526603062946,
            "unit": "ns",
            "range": "± 6.597713288102843"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4273.03820292155,
            "unit": "ns",
            "range": "± 31.558789024227707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4768.141596476237,
            "unit": "ns",
            "range": "± 54.25288273831096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2687.731690724691,
            "unit": "ns",
            "range": "± 80.94937317786382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18987.84455362956,
            "unit": "ns",
            "range": "± 36.504935131380094"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5016.971046447754,
            "unit": "ns",
            "range": "± 36.70746635923251"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 5936.62703704834,
            "unit": "ns",
            "range": "± 142.23513945688404"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1796927871432,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 71.99555166562398,
            "unit": "ns",
            "range": "± 0.6463975835881256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2521.203732808431,
            "unit": "ns",
            "range": "± 55.580561907544144"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 75.28557538986206,
            "unit": "ns",
            "range": "± 0.25670614663311603"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2679.551513671875,
            "unit": "ns",
            "range": "± 22.28843005535371"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 94.93776003519694,
            "unit": "ns",
            "range": "± 2.0515791511552552"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 60.63206545511881,
            "unit": "ns",
            "range": "± 0.6710186327829475"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 57.33534683783849,
            "unit": "ns",
            "range": "± 0.09864816937768878"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 57.46006536483765,
            "unit": "ns",
            "range": "± 0.48739934622148096"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 21.86851089199384,
            "unit": "ns",
            "range": "± 0.12762519135716904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 72.24758327007294,
            "unit": "ns",
            "range": "± 0.5304754346749794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 67.9950479666392,
            "unit": "ns",
            "range": "± 0.1722375041936008"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 613.9528649648031,
            "unit": "ns",
            "range": "± 1.3913941457885537"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 603.5954389572144,
            "unit": "ns",
            "range": "± 2.9459765520246273"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 122.36318548520406,
            "unit": "ns",
            "range": "± 4.604511638710397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 664.6711718241373,
            "unit": "ns",
            "range": "± 5.313243134710109"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 738.5113906860352,
            "unit": "ns",
            "range": "± 5.433084498539791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 9264.645141601562,
            "unit": "ns",
            "range": "± 57.825337139344136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 9517.46608988444,
            "unit": "ns",
            "range": "± 63.89611237323846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 1613.0266253153484,
            "unit": "ns",
            "range": "± 10.818256125476708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 10670.081624348959,
            "unit": "ns",
            "range": "± 69.75768737436884"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 10939.916753133139,
            "unit": "ns",
            "range": "± 76.41265511437366"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.27858172357082367,
            "unit": "ns",
            "range": "± 0.004027271085880426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.5645589480797449,
            "unit": "ns",
            "range": "± 0.0017457352311540124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.27221745376785594,
            "unit": "ns",
            "range": "± 0.0020039029119704663"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.7687403770784537,
            "unit": "ns",
            "range": "± 0.012195350350211683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 12.702118421594301,
            "unit": "ns",
            "range": "± 0.06307118365411996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2279959729512533,
            "unit": "ns",
            "range": "± 0.021190361438173988"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.8588674399058025,
            "unit": "ns",
            "range": "± 0.006904017064666677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.4097042973836262,
            "unit": "ns",
            "range": "± 0.001586877985022935"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.8821363156636556,
            "unit": "ns",
            "range": "± 0.003942789708575402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5980640185674032,
            "unit": "ns",
            "range": "± 0.007204403156597598"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.691330815633138,
            "unit": "ns",
            "range": "± 0.0016312933734866255"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.2270104014078775,
            "unit": "ns",
            "range": "± 0.01543950202844708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.4294790903727215,
            "unit": "ns",
            "range": "± 0.012958602540808713"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 57.61090060075124,
            "unit": "ns",
            "range": "± 0.4489271232186615"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5896007095972697,
            "unit": "ns",
            "range": "± 0.0053787010994027105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 36.54394362370173,
            "unit": "ns",
            "range": "± 0.15602091993958134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.8778807344436647,
            "unit": "ns",
            "range": "± 0.004847356916972512"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.8808535092671712,
            "unit": "ns",
            "range": "± 0.00022570700336870743"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.8759775727589925,
            "unit": "ns",
            "range": "± 0.0029275515643287005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8826074879964193,
            "unit": "ns",
            "range": "± 0.0003299719580141745"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.1486030921936035,
            "unit": "ns",
            "range": "± 0.00529149697293706"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 15.827723056077957,
            "unit": "ns",
            "range": "± 0.09064761375129417"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 217.28314916292825,
            "unit": "ns",
            "range": "± 1.8784218322113313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1050.8196989695232,
            "unit": "ns",
            "range": "± 5.945479479329906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 22.459907859563828,
            "unit": "ns",
            "range": "± 0.04122256713474924"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 14.126457105080286,
            "unit": "ns",
            "range": "± 0.022559680710573238"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.123418574531874,
            "unit": "ns",
            "range": "± 0.023273713628112324"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 21.74133437871933,
            "unit": "ns",
            "range": "± 0.17213325477881528"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 165.83669527371725,
            "unit": "ns",
            "range": "± 0.6138552213382923"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.0713566988706589,
            "unit": "ns",
            "range": "± 0.011059776024964276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.0822538460294406,
            "unit": "ns",
            "range": "± 0.013842992122608177"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.2868903564910094,
            "unit": "ns",
            "range": "± 0.013203208191055362"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 15.241855243841806,
            "unit": "ns",
            "range": "± 0.10282156135834736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.2328563754757245,
            "unit": "ns",
            "range": "± 0.012126678619858087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.4197454862296581,
            "unit": "ns",
            "range": "± 0.011381663398573211"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.336927791436512,
            "unit": "ns",
            "range": "± 0.08082261355167372"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.9895476202170055,
            "unit": "ns",
            "range": "± 0.021958053992977733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 34.415394147237144,
            "unit": "ns",
            "range": "± 0.41170890014644707"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 646.6216589609782,
            "unit": "ns",
            "range": "± 1.361539982173906"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 118.92343068122864,
            "unit": "ns",
            "range": "± 4.172299451017378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4806.859642028809,
            "unit": "ns",
            "range": "± 11.27842206966184"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 1212.0235856374104,
            "unit": "ns",
            "range": "± 73.76404157850575"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 49406.728535970055,
            "unit": "ns",
            "range": "± 235.13007463567567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 55.036880016326904,
            "unit": "ns",
            "range": "± 0.19187383314224532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 61.34029221534729,
            "unit": "ns",
            "range": "± 0.5051681303453035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 38.435924549897514,
            "unit": "ns",
            "range": "± 0.2736938626400797"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 205.64465363820395,
            "unit": "ns",
            "range": "± 13.605168779247869"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 86.8241396745046,
            "unit": "ns",
            "range": "± 0.7511430704683332"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 117.8114840189616,
            "unit": "ns",
            "range": "± 0.7422795734959559"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 582.24542872111,
            "unit": "ns",
            "range": "± 2.480401697764563"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 636.2886374791464,
            "unit": "ns",
            "range": "± 7.266550673646548"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 375.21259609858197,
            "unit": "ns",
            "range": "± 3.2623842554531666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1753.2459456125896,
            "unit": "ns",
            "range": "± 15.49405449398531"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 672.5517352422079,
            "unit": "ns",
            "range": "± 3.480510866268168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1034.318909962972,
            "unit": "ns",
            "range": "± 12.557202760160882"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 9099.070810953775,
            "unit": "ns",
            "range": "± 63.53190605723113"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 9303.491689046225,
            "unit": "ns",
            "range": "± 28.397726960851003"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 5451.750175476074,
            "unit": "ns",
            "range": "± 27.972403601875694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 23451.462107340496,
            "unit": "ns",
            "range": "± 109.01754887094344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 9459.529169718424,
            "unit": "ns",
            "range": "± 19.8935297505368"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 14906.4465230306,
            "unit": "ns",
            "range": "± 268.08991549922433"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797018959703,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 58.96738718946775,
            "unit": "ns",
            "range": "± 0.5223773909075846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1962.8777961730957,
            "unit": "ns",
            "range": "± 35.35831871621086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 64.05480921268463,
            "unit": "ns",
            "range": "± 0.6496205838266024"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1945.491921742757,
            "unit": "ns",
            "range": "± 19.76307772223344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 75.48431865374248,
            "unit": "ns",
            "range": "± 0.8316540999602124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.42125874757767,
            "unit": "ns",
            "range": "± 0.18510386544734658"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 38.966438273588814,
            "unit": "ns",
            "range": "± 1.1001901267278087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 35.75409207741419,
            "unit": "ns",
            "range": "± 0.26316101472077114"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.46484046181043,
            "unit": "ns",
            "range": "± 0.10032989969755558"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 57.3112818201383,
            "unit": "ns",
            "range": "± 0.7180870023711406"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 49.80523551503817,
            "unit": "ns",
            "range": "± 0.23955111306779497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 388.57480478286743,
            "unit": "ns",
            "range": "± 2.0031473817111354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 385.53277317682904,
            "unit": "ns",
            "range": "± 1.704683530696998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 49.3158873518308,
            "unit": "ns",
            "range": "± 1.8197912399521998"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 447.91219329833984,
            "unit": "ns",
            "range": "± 3.159536968630464"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 537.6697966257731,
            "unit": "ns",
            "range": "± 0.43803457656715156"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5430.603284200032,
            "unit": "ns",
            "range": "± 29.343714199982365"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5780.890572865804,
            "unit": "ns",
            "range": "± 60.345456284855594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 452.96106402079266,
            "unit": "ns",
            "range": "± 16.49762547782833"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6479.106872558594,
            "unit": "ns",
            "range": "± 38.40400485385136"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7080.646751403809,
            "unit": "ns",
            "range": "± 23.789914625156886"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8965619765222073,
            "unit": "ns",
            "range": "± 0.005738027877616587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1880899022022884,
            "unit": "ns",
            "range": "± 0.020199861255237313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.34067633748054504,
            "unit": "ns",
            "range": "± 0.0001656389950498199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.1900080194075902,
            "unit": "ns",
            "range": "± 0.005033553425638093"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.738549823562304,
            "unit": "ns",
            "range": "± 0.1678462934604233"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6200871543884277,
            "unit": "ns",
            "range": "± 0.0016635518567808302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5096480051676435,
            "unit": "ns",
            "range": "± 0.025627341569755394"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.86012908299764,
            "unit": "ns",
            "range": "± 0.015798253679339243"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.947988505045573,
            "unit": "ns",
            "range": "± 0.006589252503073231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6313068720499674,
            "unit": "ns",
            "range": "± 0.0052761871635137285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.804863353093465,
            "unit": "ns",
            "range": "± 0.005471360167757131"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3068003374735517,
            "unit": "ns",
            "range": "± 0.004046932178059846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.842306224822998,
            "unit": "ns",
            "range": "± 0.0055821915894406805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 53.402330438296,
            "unit": "ns",
            "range": "± 0.5478730744319864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6314924068450928,
            "unit": "ns",
            "range": "± 0.004116786954307924"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.66443528731664,
            "unit": "ns",
            "range": "± 0.18525417948620218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9468843104044596,
            "unit": "ns",
            "range": "± 0.0057260934029077434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9494415677388509,
            "unit": "ns",
            "range": "± 0.0069244513048722384"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6323809830347696,
            "unit": "ns",
            "range": "± 0.004181538824818333"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9514615777333577,
            "unit": "ns",
            "range": "± 0.0009333878058707839"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.946859292348226,
            "unit": "ns",
            "range": "± 0.003740366717995412"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.371309161186218,
            "unit": "ns",
            "range": "± 0.03964101429540428"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 185.65821584065756,
            "unit": "ns",
            "range": "± 2.1283580161312075"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1017.2047328948975,
            "unit": "ns",
            "range": "± 14.46650645066221"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.931956440210342,
            "unit": "ns",
            "range": "± 0.018654007369935187"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.787794798612595,
            "unit": "ns",
            "range": "± 0.06565480802438588"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.322981541355452,
            "unit": "ns",
            "range": "± 0.04526326101964796"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 33.585900535186134,
            "unit": "ns",
            "range": "± 0.13448126606531352"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.61195151011148,
            "unit": "ns",
            "range": "± 0.6946193046625959"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9866357818245888,
            "unit": "ns",
            "range": "± 0.0032862182341107334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.120251509050528,
            "unit": "ns",
            "range": "± 0.02748861521805521"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.012761904547612,
            "unit": "ns",
            "range": "± 0.000711824997348929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.077347859740257,
            "unit": "ns",
            "range": "± 0.6475831963559513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5577075829108558,
            "unit": "ns",
            "range": "± 0.03966182286430131"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.749418300886949,
            "unit": "ns",
            "range": "± 0.01705034972266754"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.64556113878886,
            "unit": "ns",
            "range": "± 0.32307095245485007"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9502719466884932,
            "unit": "ns",
            "range": "± 0.014949038020945883"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 28.02591109275818,
            "unit": "ns",
            "range": "± 0.4268606839721607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 597.5344654719034,
            "unit": "ns",
            "range": "± 9.34054947879061"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 75.2961455186208,
            "unit": "ns",
            "range": "± 0.451375716983789"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4519.717188517253,
            "unit": "ns",
            "range": "± 8.644205911472781"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 473.78639634450275,
            "unit": "ns",
            "range": "± 12.487895392182104"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45517.0146484375,
            "unit": "ns",
            "range": "± 249.90396234632135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.747193197409313,
            "unit": "ns",
            "range": "± 0.22377478468892975"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 70.19307978947957,
            "unit": "ns",
            "range": "± 0.7338303171270463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.154045919577282,
            "unit": "ns",
            "range": "± 0.14354318597011226"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 162.74122055371603,
            "unit": "ns",
            "range": "± 3.9418309064246277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 67.99891652663548,
            "unit": "ns",
            "range": "± 0.2518423694972148"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 109.14284936587016,
            "unit": "ns",
            "range": "± 0.558325265988033"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 334.4261984825134,
            "unit": "ns",
            "range": "± 5.994409615591465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 481.15542634328204,
            "unit": "ns",
            "range": "± 0.2187416233088708"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 252.85640939076742,
            "unit": "ns",
            "range": "± 1.8341017385979994"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1446.9041652679443,
            "unit": "ns",
            "range": "± 18.839520672782047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 448.63569180170697,
            "unit": "ns",
            "range": "± 2.35197889525511"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 974.9083607991537,
            "unit": "ns",
            "range": "± 23.77077471225962"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5127.99973042806,
            "unit": "ns",
            "range": "± 68.16483623993055"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5992.095153808594,
            "unit": "ns",
            "range": "± 56.88614939768966"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3255.0244344075522,
            "unit": "ns",
            "range": "± 47.58695196792129"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 25471.934834798176,
            "unit": "ns",
            "range": "± 191.8462101029594"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5964.922787984212,
            "unit": "ns",
            "range": "± 41.62556467979382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7799.185953776042,
            "unit": "ns",
            "range": "± 118.4780718160079"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797100615183,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 58.042860527833305,
            "unit": "ns",
            "range": "± 0.9524267745099256"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1981.1125055948894,
            "unit": "ns",
            "range": "± 65.49583833588152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 63.08587123950323,
            "unit": "ns",
            "range": "± 0.5117997974026598"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2110.47132619222,
            "unit": "ns",
            "range": "± 85.27362175393235"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 80.15670204162598,
            "unit": "ns",
            "range": "± 0.9478252688287768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 57.77589760224024,
            "unit": "ns",
            "range": "± 0.338525701279363"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.976277550061546,
            "unit": "ns",
            "range": "± 0.3845558152803246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 35.50827010472616,
            "unit": "ns",
            "range": "± 0.46406685053536767"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.60341203212738,
            "unit": "ns",
            "range": "± 0.5649843119293823"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 56.130213816960655,
            "unit": "ns",
            "range": "± 0.5237165483661321"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 49.66705063978831,
            "unit": "ns",
            "range": "± 0.1966751132289749"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 392.7328602472941,
            "unit": "ns",
            "range": "± 3.5679816167320197"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 380.91140206654865,
            "unit": "ns",
            "range": "± 1.594968724631414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 45.9178799589475,
            "unit": "ns",
            "range": "± 0.5613250680682051"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 453.5256757736206,
            "unit": "ns",
            "range": "± 1.312065956777461"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 531.0348812739054,
            "unit": "ns",
            "range": "± 5.335809627143535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5374.9590581258135,
            "unit": "ns",
            "range": "± 33.07257643154378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5781.30086517334,
            "unit": "ns",
            "range": "± 22.916189268278373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 462.2860040664673,
            "unit": "ns",
            "range": "± 9.5123071125755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6653.696210225423,
            "unit": "ns",
            "range": "± 39.270821988025716"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7165.997535705566,
            "unit": "ns",
            "range": "± 63.993414618161864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.98029450699687,
            "unit": "ns",
            "range": "± 0.13471182184322758"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1886303164064884,
            "unit": "ns",
            "range": "± 0.017009345214525216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.34994371607899666,
            "unit": "ns",
            "range": "± 0.002067519467894657"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.209084113438924,
            "unit": "ns",
            "range": "± 0.005778616632565328"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.189702858527502,
            "unit": "ns",
            "range": "± 0.37363151988431814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6150310821533203,
            "unit": "ns",
            "range": "± 0.0012163002105646747"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5068962554931637,
            "unit": "ns",
            "range": "± 0.023803076766507416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8591868807474774,
            "unit": "ns",
            "range": "± 0.010240030061013606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9415478871663412,
            "unit": "ns",
            "range": "± 0.0023373873869978316"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6285826371510823,
            "unit": "ns",
            "range": "± 0.0005105616351240204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8062424710591636,
            "unit": "ns",
            "range": "± 0.007886247291641276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.312954617818196,
            "unit": "ns",
            "range": "± 0.009478193980504"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.849994421641032,
            "unit": "ns",
            "range": "± 0.0253395635194941"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 53.76884524027506,
            "unit": "ns",
            "range": "± 0.12952044122531864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6296505864461263,
            "unit": "ns",
            "range": "± 0.0013353235166366515"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.29721852143606,
            "unit": "ns",
            "range": "± 0.13551070680034624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.9411102571487427,
            "unit": "ns",
            "range": "± 0.00037363483757737407"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9857836278279622,
            "unit": "ns",
            "range": "± 0.036346458939967685"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6324207903544109,
            "unit": "ns",
            "range": "± 0.004635517377019472"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9422804298400879,
            "unit": "ns",
            "range": "± 0.00008145578350199397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9503139931360881,
            "unit": "ns",
            "range": "± 0.0075471889884692386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.319657484690348,
            "unit": "ns",
            "range": "± 0.10622935038133643"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 189.17066478729248,
            "unit": "ns",
            "range": "± 5.739169761740216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 872.7414496739706,
            "unit": "ns",
            "range": "± 3.5684885496944183"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.900655607382458,
            "unit": "ns",
            "range": "± 0.14000536356297544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.99781596660614,
            "unit": "ns",
            "range": "± 0.28643550286300484"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.32476503153642,
            "unit": "ns",
            "range": "± 0.06948133822282081"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 33.65111766258875,
            "unit": "ns",
            "range": "± 0.21275508760675188"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 196.70357402165732,
            "unit": "ns",
            "range": "± 0.2703329306868191"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.9960913894077141,
            "unit": "ns",
            "range": "± 0.003507044863430837"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.1132860531409583,
            "unit": "ns",
            "range": "± 0.016517524903930592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0438426186641057,
            "unit": "ns",
            "range": "± 0.02569088012504656"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.570353796084722,
            "unit": "ns",
            "range": "± 0.12985708018518305"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.541275478899479,
            "unit": "ns",
            "range": "± 0.0033998988374741887"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.1063544154167175,
            "unit": "ns",
            "range": "± 0.049619113554367336"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 22.64043802022934,
            "unit": "ns",
            "range": "± 0.15332305686379955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 3.105444796383381,
            "unit": "ns",
            "range": "± 0.22203595488782304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.463596045970917,
            "unit": "ns",
            "range": "± 0.4336665878048083"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 604.9977169036865,
            "unit": "ns",
            "range": "± 2.5817534382381395"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 71.39071786403656,
            "unit": "ns",
            "range": "± 1.7750447465827344"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4546.957646687825,
            "unit": "ns",
            "range": "± 55.679187995414644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 459.21276632944745,
            "unit": "ns",
            "range": "± 10.047551788213319"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 45135.739390055336,
            "unit": "ns",
            "range": "± 274.7951242739474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.117186923821766,
            "unit": "ns",
            "range": "± 0.6763420624008405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 45.475906709829964,
            "unit": "ns",
            "range": "± 0.3440927175096503"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 26.93605226278305,
            "unit": "ns",
            "range": "± 0.09391939719559964"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 162.35120050112405,
            "unit": "ns",
            "range": "± 0.5917695426868532"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 68.38504723707835,
            "unit": "ns",
            "range": "± 1.9840066493007735"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 108.60782331228256,
            "unit": "ns",
            "range": "± 3.1885860688293315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 332.86925983428955,
            "unit": "ns",
            "range": "± 4.264439318107445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 606.2418966293335,
            "unit": "ns",
            "range": "± 2.474768820497011"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 253.5821917851766,
            "unit": "ns",
            "range": "± 2.7728284839119026"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1411.8560625712078,
            "unit": "ns",
            "range": "± 12.014662050317915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 482.1076515515645,
            "unit": "ns",
            "range": "± 2.3146337717729164"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 979.1727625528971,
            "unit": "ns",
            "range": "± 23.357979565580365"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5197.32687886556,
            "unit": "ns",
            "range": "± 34.8190126419441"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5955.589991251628,
            "unit": "ns",
            "range": "± 69.43934248101846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3304.6053632100425,
            "unit": "ns",
            "range": "± 76.10698446938719"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 19871.389607747395,
            "unit": "ns",
            "range": "± 231.88086873730606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6015.882710774739,
            "unit": "ns",
            "range": "± 81.90381285644703"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 8464.119481404623,
            "unit": "ns",
            "range": "± 148.88580360872464"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797185208877,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 55.309532264868416,
            "unit": "ns",
            "range": "± 0.45113291114431836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1655.9705556233723,
            "unit": "ns",
            "range": "± 128.58183767128963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 53.385565519332886,
            "unit": "ns",
            "range": "± 0.28708463177211047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1643.9206644694011,
            "unit": "ns",
            "range": "± 23.350784271729864"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 63.55554940303167,
            "unit": "ns",
            "range": "± 0.4018570582649928"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 45.68930440147718,
            "unit": "ns",
            "range": "± 0.49491658998592886"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.14210656285286,
            "unit": "ns",
            "range": "± 0.7799736380788016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 27.62932710846265,
            "unit": "ns",
            "range": "± 0.17439457276042777"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 11.88304209212462,
            "unit": "ns",
            "range": "± 0.1162258805929058"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 41.44939184188843,
            "unit": "ns",
            "range": "± 0.15566437431112332"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 40.685102661450706,
            "unit": "ns",
            "range": "± 0.5565231924667159"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 287.0677032470703,
            "unit": "ns",
            "range": "± 0.18790886736827836"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 285.92744477589923,
            "unit": "ns",
            "range": "± 2.862717365825029"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 31.34615273276965,
            "unit": "ns",
            "range": "± 0.2161790069151624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 360.983269850413,
            "unit": "ns",
            "range": "± 4.625828767135029"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 443.18211968739826,
            "unit": "ns",
            "range": "± 3.349622593834955"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4436.381716410319,
            "unit": "ns",
            "range": "± 57.966986324382816"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4537.2230275472,
            "unit": "ns",
            "range": "± 15.893130642939559"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 315.45976400375366,
            "unit": "ns",
            "range": "± 5.621126220854724"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5254.590906778972,
            "unit": "ns",
            "range": "± 26.287399357040353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 5954.900914510091,
            "unit": "ns",
            "range": "± 3.5938350839294455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.49926825364430744,
            "unit": "ns",
            "range": "± 0.0026192771870679195"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.7541640313963095,
            "unit": "ns",
            "range": "± 0.0038865996487610307"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.41014818164209527,
            "unit": "ns",
            "range": "± 0.012392186728555606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.913906492292881,
            "unit": "ns",
            "range": "± 0.008832862403920491"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.300420174996058,
            "unit": "ns",
            "range": "± 0.055267903690439206"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.2144239120483395,
            "unit": "ns",
            "range": "± 0.012173026421136445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.932191904703776,
            "unit": "ns",
            "range": "± 0.018836448850127807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.479859343210856,
            "unit": "ns",
            "range": "± 0.012467409805909331"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.787883474667867,
            "unit": "ns",
            "range": "± 0.0026002357914047453"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.5535481170018514,
            "unit": "ns",
            "range": "± 0.0048116272149714276"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.5898736508687337,
            "unit": "ns",
            "range": "± 0.005354245013434391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 2.379305694580078,
            "unit": "ns",
            "range": "± 0.02120720011447248"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.471565335591634,
            "unit": "ns",
            "range": "± 0.008222423679819964"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.92983355124792,
            "unit": "ns",
            "range": "± 0.21340220995359152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.5533656469980875,
            "unit": "ns",
            "range": "± 0.0025402917507854994"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 32.0624361038208,
            "unit": "ns",
            "range": "± 0.2938884199038297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.7361591517130535,
            "unit": "ns",
            "range": "± 0.00033859867458790817"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.749655657450358,
            "unit": "ns",
            "range": "± 0.016778792545572158"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5553203738530477,
            "unit": "ns",
            "range": "± 0.0058113998347285025"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.8310023539861043,
            "unit": "ns",
            "range": "± 0.0034614935100945486"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6916535603205363,
            "unit": "ns",
            "range": "± 0.00024796066722304524"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 12.995978832244873,
            "unit": "ns",
            "range": "± 0.07817516683146035"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 160.84201804796854,
            "unit": "ns",
            "range": "± 0.878533153179977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 816.2971165974935,
            "unit": "ns",
            "range": "± 3.6538664227870723"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.55554661154747,
            "unit": "ns",
            "range": "± 0.02189703091012182"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.649756620327631,
            "unit": "ns",
            "range": "± 0.0465896373232087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 8.228693524996439,
            "unit": "ns",
            "range": "± 0.012875876921131351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 24.725067893664043,
            "unit": "ns",
            "range": "± 0.011752105988888506"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 122.50812204678853,
            "unit": "ns",
            "range": "± 0.5208744679522241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.427712120115757,
            "unit": "ns",
            "range": "± 0.01236775517365613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 1.9014785960316658,
            "unit": "ns",
            "range": "± 0.019087389182035883"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.7259841014941534,
            "unit": "ns",
            "range": "± 0.0019561119289402402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 10.602376744151115,
            "unit": "ns",
            "range": "± 0.0697703638700513"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.0812259701391063,
            "unit": "ns",
            "range": "± 0.0009902681507826547"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.4503428836663566,
            "unit": "ns",
            "range": "± 0.045693239101141606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 17.772765169541042,
            "unit": "ns",
            "range": "± 0.26759701360916155"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.3391572808225949,
            "unit": "ns",
            "range": "± 0.04606616173958854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 21.272623161474865,
            "unit": "ns",
            "range": "± 0.15377506660237297"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 435.2192014058431,
            "unit": "ns",
            "range": "± 4.110258214781222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 58.617205023765564,
            "unit": "ns",
            "range": "± 3.877828545432397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3752.2946027119956,
            "unit": "ns",
            "range": "± 40.545820001614345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 479.01680755615234,
            "unit": "ns",
            "range": "± 37.758345201291874"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 31372.935465494793,
            "unit": "ns",
            "range": "± 197.53215160858065"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 30.559058090051014,
            "unit": "ns",
            "range": "± 0.03319717535757922"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 37.77531253298124,
            "unit": "ns",
            "range": "± 0.04560485999010876"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 21.54407450556755,
            "unit": "ns",
            "range": "± 0.05962288656073414"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 142.34491912523904,
            "unit": "ns",
            "range": "± 2.2595849922581905"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 53.83235992987951,
            "unit": "ns",
            "range": "± 1.1119270014022793"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 66.25521961847942,
            "unit": "ns",
            "range": "± 0.839516611456723"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 282.1382891337077,
            "unit": "ns",
            "range": "± 1.6865245320744742"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 400.2365992863973,
            "unit": "ns",
            "range": "± 4.58296123262404"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 191.27645842234293,
            "unit": "ns",
            "range": "± 0.9012217153913978"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1301.9072545369465,
            "unit": "ns",
            "range": "± 26.812620429277803"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 338.56094376246136,
            "unit": "ns",
            "range": "± 1.9051698397291241"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 446.10618591308594,
            "unit": "ns",
            "range": "± 7.792584544914449"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4375.368326822917,
            "unit": "ns",
            "range": "± 41.11354553021149"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4980.734975179036,
            "unit": "ns",
            "range": "± 45.69264109722303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2792.3404134114585,
            "unit": "ns",
            "range": "± 43.498432743507294"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18538.362904866535,
            "unit": "ns",
            "range": "± 554.773526990842"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5164.523422241211,
            "unit": "ns",
            "range": "± 8.692995305380004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 6834.6008707682295,
            "unit": "ns",
            "range": "± 147.91929946731693"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797277276843,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 32.228695740302406,
            "unit": "ns",
            "range": "± 0.17036011553426814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1225.6791763305664,
            "unit": "ns",
            "range": "± 8.574223355420504"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 35.276391208171844,
            "unit": "ns",
            "range": "± 1.147179922611729"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1362.202386856079,
            "unit": "ns",
            "range": "± 6.960489847434813"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 39.50932319959005,
            "unit": "ns",
            "range": "± 0.843654323301431"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 27.34698784351349,
            "unit": "ns",
            "range": "± 0.5152364407312732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 20.603261133035023,
            "unit": "ns",
            "range": "± 0.5854766890647779"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 20.52469716469447,
            "unit": "ns",
            "range": "± 0.5310275064641289"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 8.738042230407396,
            "unit": "ns",
            "range": "± 0.1259014480407488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 31.90005836884181,
            "unit": "ns",
            "range": "± 0.844787488613895"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 27.422985424598057,
            "unit": "ns",
            "range": "± 0.4189071443811779"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 216.9430836836497,
            "unit": "ns",
            "range": "± 6.383414055703021"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 208.63666224479675,
            "unit": "ns",
            "range": "± 5.185181562341939"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 24.436773657798767,
            "unit": "ns",
            "range": "± 0.8878390367213991"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 268.65510606765747,
            "unit": "ns",
            "range": "± 2.6425857210169434"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 334.67129977544147,
            "unit": "ns",
            "range": "± 4.893036539701072"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 3275.262507120768,
            "unit": "ns",
            "range": "± 110.35240760890231"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 4576.907742818196,
            "unit": "ns",
            "range": "± 107.72698600440208"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 256.5753746032715,
            "unit": "ns",
            "range": "± 15.650835296843772"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3703.5123151143393,
            "unit": "ns",
            "range": "± 27.922379008244658"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4631.996922810872,
            "unit": "ns",
            "range": "± 31.30503470049135"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.03226517761747042,
            "unit": "ns",
            "range": "± 0.00373015083415353"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.3162378513564666,
            "unit": "ns",
            "range": "± 0.02645084747294264"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.04011655474702517,
            "unit": "ns",
            "range": "± 0.02797686434854161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.4498570958773295,
            "unit": "ns",
            "range": "± 0.005596574005538061"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.961862886945407,
            "unit": "ns",
            "range": "± 0.0918135533672973"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4887114626566567,
            "unit": "ns",
            "range": "± 0.001767924934414516"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4211376380920413,
            "unit": "ns",
            "range": "± 0.02452095203711896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.613277265548706,
            "unit": "ns",
            "range": "± 0.013878292386137947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5694003477096558,
            "unit": "ns",
            "range": "± 0.0050498378541048205"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.38589628171920776,
            "unit": "ns",
            "range": "± 0.0027255860957550583"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.098650436401367,
            "unit": "ns",
            "range": "± 0.0065432363817730654"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.4827708473205565,
            "unit": "ns",
            "range": "± 0.016937924094354705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.6338642495473226,
            "unit": "ns",
            "range": "± 0.04870806455434493"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 29.307381590207417,
            "unit": "ns",
            "range": "± 0.14977363114579356"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.3639474867184957,
            "unit": "ns",
            "range": "± 0.009489293110801418"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 19.51197225848834,
            "unit": "ns",
            "range": "± 0.13373677785071217"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5595843486785889,
            "unit": "ns",
            "range": "± 0.010626443654883194"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5470031801859537,
            "unit": "ns",
            "range": "± 0.005355498883763011"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5077408224741619,
            "unit": "ns",
            "range": "± 0.01311333108330624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.6191259524027507,
            "unit": "ns",
            "range": "± 0.00670964630741692"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6627071990966797,
            "unit": "ns",
            "range": "± 0.0029035695587304473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 9.143589283029238,
            "unit": "ns",
            "range": "± 0.3176231833927918"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 111.81467525164287,
            "unit": "ns",
            "range": "± 6.639517835861834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 572.7940123875936,
            "unit": "ns",
            "range": "± 17.035138689279826"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.47047245502472,
            "unit": "ns",
            "range": "± 0.05663200861896378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 8.083398963014284,
            "unit": "ns",
            "range": "± 0.28496526060650607"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.622849168876807,
            "unit": "ns",
            "range": "± 0.12942874684763792"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 21.162317564090092,
            "unit": "ns",
            "range": "± 0.4020951011727166"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 90.03520556290944,
            "unit": "ns",
            "range": "± 1.3494063696209815"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.8509070873260498,
            "unit": "ns",
            "range": "± 0.02888976140207439"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.9778925490876039,
            "unit": "ns",
            "range": "± 0.05883237124087624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.15762684307992458,
            "unit": "ns",
            "range": "± 0.009289401013037718"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 8.79092632730802,
            "unit": "ns",
            "range": "± 0.0600943296658643"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.256435548265775,
            "unit": "ns",
            "range": "± 0.0564616816485494"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.1773843715588252,
            "unit": "ns",
            "range": "± 0.052701378887914145"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 14.413679132858912,
            "unit": "ns",
            "range": "± 0.3555374565383016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 0.9410321414470673,
            "unit": "ns",
            "range": "± 0.03360838374933331"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 17.74738997220993,
            "unit": "ns",
            "range": "± 0.5587499857428322"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 363.70413812001544,
            "unit": "ns",
            "range": "± 13.61586433521089"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 51.132074534893036,
            "unit": "ns",
            "range": "± 1.7609277394857996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2705.2859497070312,
            "unit": "ns",
            "range": "± 116.82069723846364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 316.69833850860596,
            "unit": "ns",
            "range": "± 13.285768862484039"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 24961.779042561848,
            "unit": "ns",
            "range": "± 78.82771511485448"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 18.854959001143772,
            "unit": "ns",
            "range": "± 0.6398902473285896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 24.86627396941185,
            "unit": "ns",
            "range": "± 0.8910664680192052"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 17.482457021872204,
            "unit": "ns",
            "range": "± 0.8464501324733821"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 113.41035308440526,
            "unit": "ns",
            "range": "± 8.924072906925465"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 43.40652412176132,
            "unit": "ns",
            "range": "± 1.2337059686035854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 54.270415822664894,
            "unit": "ns",
            "range": "± 1.0133560107987833"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 210.19956064224243,
            "unit": "ns",
            "range": "± 9.281715289869581"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 249.88402859369913,
            "unit": "ns",
            "range": "± 1.6903523122958077"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 134.80759938557944,
            "unit": "ns",
            "range": "± 2.5794410657141666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 967.1426219940186,
            "unit": "ns",
            "range": "± 43.29889326715061"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 271.34423065185547,
            "unit": "ns",
            "range": "± 1.7296599497812464"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 290.39312918980914,
            "unit": "ns",
            "range": "± 4.2331836159707334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3547.9125849405923,
            "unit": "ns",
            "range": "± 104.60508982741112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4482.09388478597,
            "unit": "ns",
            "range": "± 240.8550105704116"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 2000.4692967732747,
            "unit": "ns",
            "range": "± 11.660773879450732"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 12515.324651082357,
            "unit": "ns",
            "range": "± 256.34682009072867"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 3483.0139795939126,
            "unit": "ns",
            "range": "± 72.3077879897376"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 4236.403111775716,
            "unit": "ns",
            "range": "± 56.85264605652813"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797377432493,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 59.29125060637792,
            "unit": "ns",
            "range": "± 0.6931283762340623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2062.7949587504067,
            "unit": "ns",
            "range": "± 139.17185148817174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 61.99665755033493,
            "unit": "ns",
            "range": "± 0.5838802418415894"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1999.835075378418,
            "unit": "ns",
            "range": "± 34.22701791175768"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 74.26927091677983,
            "unit": "ns",
            "range": "± 0.5566625866650972"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 56.459842224915825,
            "unit": "ns",
            "range": "± 0.058443370015899776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 36.87716666857401,
            "unit": "ns",
            "range": "± 0.4136829145381584"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 36.062050392230354,
            "unit": "ns",
            "range": "± 0.22141266936467313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 14.059599151213964,
            "unit": "ns",
            "range": "± 0.07954601289045166"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 86.01660247643788,
            "unit": "ns",
            "range": "± 0.21157659882865354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 48.64426125089327,
            "unit": "ns",
            "range": "± 0.15886230554408265"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 382.20136944452923,
            "unit": "ns",
            "range": "± 1.3183049040431705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 391.43262163798016,
            "unit": "ns",
            "range": "± 4.101359132365385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 45.83216824134191,
            "unit": "ns",
            "range": "± 0.5921685232308216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 447.5088160832723,
            "unit": "ns",
            "range": "± 6.149449651421199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 530.3468516667684,
            "unit": "ns",
            "range": "± 5.690607964749647"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5310.310338338216,
            "unit": "ns",
            "range": "± 26.246777859489473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5725.00695292155,
            "unit": "ns",
            "range": "± 43.48969502349064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 472.39475472768146,
            "unit": "ns",
            "range": "± 5.872560693827444"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6493.417335510254,
            "unit": "ns",
            "range": "± 46.84391187655705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7134.289707183838,
            "unit": "ns",
            "range": "± 90.57969596212313"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.9039727126558622,
            "unit": "ns",
            "range": "± 0.009772771593532958"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1646435397366683,
            "unit": "ns",
            "range": "± 0.003141562558625742"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3652653619647026,
            "unit": "ns",
            "range": "± 0.020454017554617288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.2338294349610806,
            "unit": "ns",
            "range": "± 0.027477772719548398"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 9.671786809961,
            "unit": "ns",
            "range": "± 0.03972219785147613"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.6278126106262207,
            "unit": "ns",
            "range": "± 0.010524646702249979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5055316251118978,
            "unit": "ns",
            "range": "± 0.016657026640514654"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.8780139872233073,
            "unit": "ns",
            "range": "± 0.00966227491134844"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9409969444274902,
            "unit": "ns",
            "range": "± 0.0007854487895620295"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.628284704208374,
            "unit": "ns",
            "range": "± 0.00010447930963561638"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8010656375885008,
            "unit": "ns",
            "range": "± 0.00018790989435930804"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.312141334533692,
            "unit": "ns",
            "range": "± 0.0012210894304265443"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.855475737253825,
            "unit": "ns",
            "range": "± 0.005020833906822871"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 52.569803178310394,
            "unit": "ns",
            "range": "± 0.32592132532846474"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6284317172368369,
            "unit": "ns",
            "range": "± 0.0007051396773541601"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 38.42518937587738,
            "unit": "ns",
            "range": "± 0.3285289564410124"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.942224006652832,
            "unit": "ns",
            "range": "± 0.0005635278494551602"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.940050053914388,
            "unit": "ns",
            "range": "± 0.00024136236200137436"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6363444067637126,
            "unit": "ns",
            "range": "± 0.00677376410024899"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9427760788599651,
            "unit": "ns",
            "range": "± 0.0004211357259347351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.9500366455713909,
            "unit": "ns",
            "range": "± 0.016383753904339132"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.294866243998209,
            "unit": "ns",
            "range": "± 0.15051485767718567"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 194.1521157423655,
            "unit": "ns",
            "range": "± 1.2370972031328042"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 876.0246845881144,
            "unit": "ns",
            "range": "± 4.083627118012063"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.941378086805344,
            "unit": "ns",
            "range": "± 0.14486562212955142"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.857391546169916,
            "unit": "ns",
            "range": "± 0.24113987072907375"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.286210104823112,
            "unit": "ns",
            "range": "± 0.047011327456483405"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 36.50749182701111,
            "unit": "ns",
            "range": "± 0.14747317847756705"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 222.3188717365265,
            "unit": "ns",
            "range": "± 0.46341236255742047"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.89602721358339,
            "unit": "ns",
            "range": "± 0.014435191761257288"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.208552730580171,
            "unit": "ns",
            "range": "± 0.12828649491876062"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.020590824385484,
            "unit": "ns",
            "range": "± 0.0022196659834160704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 12.785941993196806,
            "unit": "ns",
            "range": "± 0.12674433236501095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.555615894496441,
            "unit": "ns",
            "range": "± 0.06779281703832947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 3.0750274285674095,
            "unit": "ns",
            "range": "± 0.0038408672791408385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 23.1124430000782,
            "unit": "ns",
            "range": "± 0.16369400838457054"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9509315863251686,
            "unit": "ns",
            "range": "± 0.008617954495628341"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 27.10237769285838,
            "unit": "ns",
            "range": "± 0.0785444565220739"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 599.0331287384033,
            "unit": "ns",
            "range": "± 6.366156641224361"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 74.96579633156459,
            "unit": "ns",
            "range": "± 2.507908824511304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4635.740414937337,
            "unit": "ns",
            "range": "± 16.067015018891947"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 522.723658879598,
            "unit": "ns",
            "range": "± 20.973132834786977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 47432.457275390625,
            "unit": "ns",
            "range": "± 345.0618095923285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 31.622568368911743,
            "unit": "ns",
            "range": "± 0.6264906503894095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 46.17897072434425,
            "unit": "ns",
            "range": "± 0.14268963335702112"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 27.490756024916966,
            "unit": "ns",
            "range": "± 0.0805128573994617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 164.46746842066446,
            "unit": "ns",
            "range": "± 0.4156684999611289"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 71.02750031153361,
            "unit": "ns",
            "range": "± 1.257841680535913"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 107.81806280215581,
            "unit": "ns",
            "range": "± 0.46032524201566066"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 331.4757178624471,
            "unit": "ns",
            "range": "± 4.428885309720666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 597.2429081598917,
            "unit": "ns",
            "range": "± 2.0342044975429614"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 256.22015476226807,
            "unit": "ns",
            "range": "± 1.9484382197742274"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1473.3415660858154,
            "unit": "ns",
            "range": "± 8.782778381393216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 437.3094811439514,
            "unit": "ns",
            "range": "± 2.8265176559625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 969.9377981821696,
            "unit": "ns",
            "range": "± 18.63474705133291"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5136.556597391765,
            "unit": "ns",
            "range": "± 46.37809496110616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5935.146797180176,
            "unit": "ns",
            "range": "± 22.994613294990476"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3270.3531786600747,
            "unit": "ns",
            "range": "± 39.924282086192854"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18823.355575561523,
            "unit": "ns",
            "range": "± 38.3083045708146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6151.357404073079,
            "unit": "ns",
            "range": "± 211.33924088759682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 7775.513783772786,
            "unit": "ns",
            "range": "± 80.13551750008735"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797432132641,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 60.35696347554525,
            "unit": "ns",
            "range": "± 1.0488522559716382"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1838.2369791666667,
            "unit": "ns",
            "range": "± 42.60088857238296"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 66.65890781084697,
            "unit": "ns",
            "range": "± 3.3945872308836345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2012.993148803711,
            "unit": "ns",
            "range": "± 44.76511604968406"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 79.8032456835111,
            "unit": "ns",
            "range": "± 0.22448934669111834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 59.240627467632294,
            "unit": "ns",
            "range": "± 0.9029434796341965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 68.37162762880325,
            "unit": "ns",
            "range": "± 0.33147476003923776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 41.30814331769943,
            "unit": "ns",
            "range": "± 0.1707272600614495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 18.0322148501873,
            "unit": "ns",
            "range": "± 0.25897776654321636"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 61.8645312388738,
            "unit": "ns",
            "range": "± 1.8935912485043318"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 54.50876357158025,
            "unit": "ns",
            "range": "± 0.2789818618191419"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 421.4411705334981,
            "unit": "ns",
            "range": "± 2.3928218326095814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 413.2265830039978,
            "unit": "ns",
            "range": "± 9.55202201716969"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 59.652092814445496,
            "unit": "ns",
            "range": "± 2.8650751296704744"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 479.2168944676717,
            "unit": "ns",
            "range": "± 8.920273796291609"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 564.6004155476888,
            "unit": "ns",
            "range": "± 5.8053071103525"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5864.121503194173,
            "unit": "ns",
            "range": "± 76.70751286531544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6322.528648376465,
            "unit": "ns",
            "range": "± 18.703261219369974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 696.846707979838,
            "unit": "ns",
            "range": "± 26.92647159487577"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6912.270029703776,
            "unit": "ns",
            "range": "± 50.68343215589562"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 7633.192876180013,
            "unit": "ns",
            "range": "± 74.72250065745814"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.8944709114730358,
            "unit": "ns",
            "range": "± 0.003655720593981115"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 1.1940429955720901,
            "unit": "ns",
            "range": "± 0.04539493998540303"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3862128381927808,
            "unit": "ns",
            "range": "± 0.019276206798098897"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 1.3029841830333073,
            "unit": "ns",
            "range": "± 0.015853190963044488"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.179546450575193,
            "unit": "ns",
            "range": "± 0.16407913734926974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 2.650328315734863,
            "unit": "ns",
            "range": "± 0.04675216124736736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 2.5004387639363608,
            "unit": "ns",
            "range": "± 0.004868094557153736"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 2.886467906951904,
            "unit": "ns",
            "range": "± 0.0628976773371032"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.9445992829004924,
            "unit": "ns",
            "range": "± 0.003796689506408245"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6332479044596354,
            "unit": "ns",
            "range": "± 0.001414342516650652"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.8380099824269613,
            "unit": "ns",
            "range": "± 0.008131764025208495"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 3.3291811599731447,
            "unit": "ns",
            "range": "± 0.011894968840913204"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 2.8408216654459637,
            "unit": "ns",
            "range": "± 0.0030873774980088578"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 56.14695022503535,
            "unit": "ns",
            "range": "± 0.34966282335807675"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.6298821897506715,
            "unit": "ns",
            "range": "± 0.0010339728017268216"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 40.22297968467077,
            "unit": "ns",
            "range": "± 0.20950553640956565"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.944332791964213,
            "unit": "ns",
            "range": "± 0.004450180142035862"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.9418740825653075,
            "unit": "ns",
            "range": "± 0.0010896488056245683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.6351077566146851,
            "unit": "ns",
            "range": "± 0.008092361608292806"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.9465981683731078,
            "unit": "ns",
            "range": "± 0.0026901773597902885"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.945584641456604,
            "unit": "ns",
            "range": "± 0.006203526849950253"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 14.264292349418005,
            "unit": "ns",
            "range": "± 0.016671542833839457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 203.7846654256185,
            "unit": "ns",
            "range": "± 1.857056378644881"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 896.897084236145,
            "unit": "ns",
            "range": "± 5.232781166675866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.410832996169727,
            "unit": "ns",
            "range": "± 0.08404624869294218"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 12.890628834565481,
            "unit": "ns",
            "range": "± 0.24371766349839416"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 9.285811856389046,
            "unit": "ns",
            "range": "± 0.007464717019567681"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 35.08491429686546,
            "unit": "ns",
            "range": "± 0.07889767140119168"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 195.61297170321146,
            "unit": "ns",
            "range": "± 0.23535830228380963"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 1.973098714525501,
            "unit": "ns",
            "range": "± 0.02736480768356105"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 2.107640452682972,
            "unit": "ns",
            "range": "± 0.007181631068313398"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 1.0375363677740097,
            "unit": "ns",
            "range": "± 0.019073730340417587"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.270453125238419,
            "unit": "ns",
            "range": "± 0.33389294604185477"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 2.5278981079657874,
            "unit": "ns",
            "range": "± 0.020205860018768507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 2.840998356540998,
            "unit": "ns",
            "range": "± 0.16289686033283185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 24.438263326883316,
            "unit": "ns",
            "range": "± 0.05799306210808355"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.9453199207782745,
            "unit": "ns",
            "range": "± 0.0028723190925021356"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 31.362612167994182,
            "unit": "ns",
            "range": "± 0.2061607775014161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 638.6082503000895,
            "unit": "ns",
            "range": "± 6.820156581410246"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 90.14972386757533,
            "unit": "ns",
            "range": "± 4.734301370285147"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4868.902910868327,
            "unit": "ns",
            "range": "± 12.12553364207439"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 653.0298528671265,
            "unit": "ns",
            "range": "± 45.118385006198146"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 48048.167805989586,
            "unit": "ns",
            "range": "± 400.8228256902334"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 34.278112490971886,
            "unit": "ns",
            "range": "± 0.06719212950461766"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 50.68575602769852,
            "unit": "ns",
            "range": "± 0.5582056256663002"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 30.61488385995229,
            "unit": "ns",
            "range": "± 0.19387309683828866"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 174.10916209220886,
            "unit": "ns",
            "range": "± 0.7775814414720036"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 74.97705932458241,
            "unit": "ns",
            "range": "± 0.7505557014148134"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 118.90407641728719,
            "unit": "ns",
            "range": "± 1.6423191188846022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 356.63906542460126,
            "unit": "ns",
            "range": "± 2.0610476963017677"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 626.4828122456869,
            "unit": "ns",
            "range": "± 10.669029270268174"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 279.30890560150146,
            "unit": "ns",
            "range": "± 1.2466997675126386"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1562.2723960876465,
            "unit": "ns",
            "range": "± 13.366810769428202"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 469.2843774159749,
            "unit": "ns",
            "range": "± 3.7565184858387446"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 1091.4676030476887,
            "unit": "ns",
            "range": "± 11.034239762872623"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5604.08664449056,
            "unit": "ns",
            "range": "± 127.8971880536584"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6243.806625366211,
            "unit": "ns",
            "range": "± 29.031484569214097"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 7127.222124735515,
            "unit": "ns",
            "range": "± 42.40631885186391"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 21047.211013793945,
            "unit": "ns",
            "range": "± 231.4985657810737"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 6427.245526631673,
            "unit": "ns",
            "range": "± 81.69922418032222"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 9015.183451334635,
            "unit": "ns",
            "range": "± 128.50770890985982"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797502234899,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 54.45153248310089,
            "unit": "ns",
            "range": "± 0.6975717090782302"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2269.146326700846,
            "unit": "ns",
            "range": "± 55.82198217664161"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 57.84980088472366,
            "unit": "ns",
            "range": "± 0.22405640035357996"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2496.679484049479,
            "unit": "ns",
            "range": "± 32.706145128969354"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 71.60865944623947,
            "unit": "ns",
            "range": "± 0.6081434144085046"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 44.72112006942431,
            "unit": "ns",
            "range": "± 0.8556138374944592"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 43.186514576276146,
            "unit": "ns",
            "range": "± 0.09661625839621074"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 42.84441582361857,
            "unit": "ns",
            "range": "± 0.44070864133885485"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 17.446668704350788,
            "unit": "ns",
            "range": "± 0.04852359934268154"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 58.070964316527046,
            "unit": "ns",
            "range": "± 0.16650786006226445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 51.98694275816282,
            "unit": "ns",
            "range": "± 0.09212480217409419"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 334.7369014422099,
            "unit": "ns",
            "range": "± 1.8317522409644715"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 335.4794333775838,
            "unit": "ns",
            "range": "± 0.5102599102606684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 93.62071881691615,
            "unit": "ns",
            "range": "± 3.82767307451517"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 426.1591685612996,
            "unit": "ns",
            "range": "± 5.03881389644511"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 451.5134482383728,
            "unit": "ns",
            "range": "± 4.100293504631294"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5134.923904418945,
            "unit": "ns",
            "range": "± 14.515619317451492"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 5125.409317016602,
            "unit": "ns",
            "range": "± 9.866348130936954"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 854.5347064336141,
            "unit": "ns",
            "range": "± 44.07257735618684"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 5650.492037455241,
            "unit": "ns",
            "range": "± 16.195356908505378"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 6329.339459737142,
            "unit": "ns",
            "range": "± 1.4149734491058834"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.4083186636368434,
            "unit": "ns",
            "range": "± 0.008287357442345761"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.4022436427573363,
            "unit": "ns",
            "range": "± 0.009987260838112914"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.0019476823508739471,
            "unit": "ns",
            "range": "± 0.0018375914056333908"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.420113197217385,
            "unit": "ns",
            "range": "± 0.0011319471667636959"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 10.14079954723517,
            "unit": "ns",
            "range": "± 0.1507479452671662"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.585292076746623,
            "unit": "ns",
            "range": "± 0.004823077896268209"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4729666430155437,
            "unit": "ns",
            "range": "± 0.034638156149090625"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.380204949696859,
            "unit": "ns",
            "range": "± 0.0037545811000082798"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.6639782400131226,
            "unit": "ns",
            "range": "± 0.002340131316264005"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.44680912081400553,
            "unit": "ns",
            "range": "± 0.0004939381218674392"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.0706797008514404,
            "unit": "ns",
            "range": "± 0.003007406575826668"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.5873417313893636,
            "unit": "ns",
            "range": "± 0.001713274728201039"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.3726141707102457,
            "unit": "ns",
            "range": "± 0.006758213867725016"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 41.75759861866633,
            "unit": "ns",
            "range": "± 0.08903654285844771"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.40405481799443566,
            "unit": "ns",
            "range": "± 0.001439385060062536"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 23.706924498081207,
            "unit": "ns",
            "range": "± 0.1371269320404339"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.6631801802317301,
            "unit": "ns",
            "range": "± 0.002796778255852898"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.6656985781987509,
            "unit": "ns",
            "range": "± 0.0006298719040988152"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.5321485385894774,
            "unit": "ns",
            "range": "± 0.0022448361721313006"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.7938814420700074,
            "unit": "ns",
            "range": "± 0.0016283097750925731"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6672837324142457,
            "unit": "ns",
            "range": "± 0.0004750209755406503"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 9.850797548890114,
            "unit": "ns",
            "range": "± 0.022014527315597755"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 155.0029685497284,
            "unit": "ns",
            "range": "± 0.4749242342787195"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 714.7164080937704,
            "unit": "ns",
            "range": "± 1.708395860392359"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 18.083461960156757,
            "unit": "ns",
            "range": "± 0.058834989697132606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 10.104943389693895,
            "unit": "ns",
            "range": "± 0.011449020691738535"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 6.328328967094421,
            "unit": "ns",
            "range": "± 0.034201932440164576"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 19.155217587947845,
            "unit": "ns",
            "range": "± 0.1075010936281847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 94.55051968495052,
            "unit": "ns",
            "range": "± 0.2564980856985199"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.4568079523742199,
            "unit": "ns",
            "range": "± 0.005994387410306734"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.4539165310561657,
            "unit": "ns",
            "range": "± 0.0012514994268772212"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.15958807989954948,
            "unit": "ns",
            "range": "± 0.002078988549959667"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 13.170224204659462,
            "unit": "ns",
            "range": "± 0.04658222046902351"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.8606659211218357,
            "unit": "ns",
            "range": "± 0.005010832165984913"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.040468653043111,
            "unit": "ns",
            "range": "± 0.00447576855256807"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 18.92619076371193,
            "unit": "ns",
            "range": "± 0.05882215068557915"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.5483317077159882,
            "unit": "ns",
            "range": "± 0.011941537062052459"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 28.01495671272278,
            "unit": "ns",
            "range": "± 0.7627154616813234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 463.4940980275472,
            "unit": "ns",
            "range": "± 0.5348289110220041"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 97.33900098005931,
            "unit": "ns",
            "range": "± 1.1757100955503657"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 3537.926165262858,
            "unit": "ns",
            "range": "± 10.055748464464791"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 741.7028719584147,
            "unit": "ns",
            "range": "± 17.157804757111045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 34518.29758707682,
            "unit": "ns",
            "range": "± 168.02994450959304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 35.74296752611796,
            "unit": "ns",
            "range": "± 0.1090976069361742"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 55.99835077921549,
            "unit": "ns",
            "range": "± 0.1758043383219683"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 32.810337603092194,
            "unit": "ns",
            "range": "± 0.17118390149353688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 157.10030619303384,
            "unit": "ns",
            "range": "± 1.0385171226150087"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 66.31885139147441,
            "unit": "ns",
            "range": "± 0.3706088333911857"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 98.22325464089711,
            "unit": "ns",
            "range": "± 0.0399435799780934"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 299.9091769854228,
            "unit": "ns",
            "range": "± 4.155123265758123"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 385.29169575373334,
            "unit": "ns",
            "range": "± 3.567554206975883"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 254.12159204483032,
            "unit": "ns",
            "range": "± 0.2136368790628252"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1346.237771987915,
            "unit": "ns",
            "range": "± 1.10123581331573"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 407.59282064437866,
            "unit": "ns",
            "range": "± 0.6158121050077483"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 738.6566321055094,
            "unit": "ns",
            "range": "± 1.6863395177308733"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 4483.466634114583,
            "unit": "ns",
            "range": "± 10.358124049048712"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 5380.347516377767,
            "unit": "ns",
            "range": "± 11.458518887456682"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3538.9680099487305,
            "unit": "ns",
            "range": "± 6.0180285739338215"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 18562.74825032552,
            "unit": "ns",
            "range": "± 52.01859840006098"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 5637.835563659668,
            "unit": "ns",
            "range": "± 6.364470051484065"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 10350.588948567709,
            "unit": "ns",
            "range": "± 82.10586263105324"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797587854458,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 68.64400660991669,
            "unit": "ns",
            "range": "± 0.6982051613689342"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 2800.2750244140625,
            "unit": "ns",
            "range": "± 265.79631559917397"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 70.61002451181412,
            "unit": "ns",
            "range": "± 0.80741811792763"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 2808.0293884277344,
            "unit": "ns",
            "range": "± 14.921380283465721"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 87.79449617862701,
            "unit": "ns",
            "range": "± 0.2865531433112812"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 65.14796108007431,
            "unit": "ns",
            "range": "± 0.16307348274664085"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 49.10487677653631,
            "unit": "ns",
            "range": "± 0.4629336122209"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 50.465929478406906,
            "unit": "ns",
            "range": "± 0.17618092090364929"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 19.635096659262974,
            "unit": "ns",
            "range": "± 0.6006447126773523"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 71.19905594984691,
            "unit": "ns",
            "range": "± 2.87151567563839"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 61.04469366868337,
            "unit": "ns",
            "range": "± 0.24598510164581694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 405.1545705795288,
            "unit": "ns",
            "range": "± 1.280284780422277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 417.9466730753581,
            "unit": "ns",
            "range": "± 0.239392550092549"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 90.02308299144109,
            "unit": "ns",
            "range": "± 2.62817369375464"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 499.64892228444415,
            "unit": "ns",
            "range": "± 2.1448499449065737"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 534.5391419728597,
            "unit": "ns",
            "range": "± 3.3375190232659624"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 5908.282976786296,
            "unit": "ns",
            "range": "± 1.660215692040337"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 6000.414138793945,
            "unit": "ns",
            "range": "± 21.64280365480644"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 1201.7496852874756,
            "unit": "ns",
            "range": "± 173.07969759982402"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 6861.245473225911,
            "unit": "ns",
            "range": "± 14.017102957995585"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 8202.988123575846,
            "unit": "ns",
            "range": "± 19.02104562358514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.33565978209177655,
            "unit": "ns",
            "range": "± 0.01988410771746045"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.6727301540474097,
            "unit": "ns",
            "range": "± 0.011085321705340694"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0.3306192060311635,
            "unit": "ns",
            "range": "± 0.00028603753211082974"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.663206297904253,
            "unit": "ns",
            "range": "± 0.012359245783415728"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 11.804257834951082,
            "unit": "ns",
            "range": "± 0.3349672301397097"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.9888948567708333,
            "unit": "ns",
            "range": "± 0.018467454921053457"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.6693675130208332,
            "unit": "ns",
            "range": "± 0.002159169502126558"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.9394429804484048,
            "unit": "ns",
            "range": "± 0.02741588025107606"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.8934252818425495,
            "unit": "ns",
            "range": "± 0.005641719291825514"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.6796807295481363,
            "unit": "ns",
            "range": "± 0.0016094444331373617"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.3710174185434978,
            "unit": "ns",
            "range": "± 0.0014910703094480357"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.9502678629557293,
            "unit": "ns",
            "range": "± 0.008804496093436472"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.9248459129333497,
            "unit": "ns",
            "range": "± 0.0009352406276882559"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 55.52106054623922,
            "unit": "ns",
            "range": "± 0.16504699241522958"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.9925775890350342,
            "unit": "ns",
            "range": "± 0.0007804082734440579"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 32.17121368646622,
            "unit": "ns",
            "range": "± 0.1974335433818227"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.872281538327535,
            "unit": "ns",
            "range": "± 0.03494974452386717"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.8578559090296428,
            "unit": "ns",
            "range": "± 0.005794009944098775"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.8521094147364298,
            "unit": "ns",
            "range": "± 0.017533222762190364"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 1.0117084007263184,
            "unit": "ns",
            "range": "± 0.004702425985221794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 1.005922965367635,
            "unit": "ns",
            "range": "± 0.0006300208133305363"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 13.277460038661957,
            "unit": "ns",
            "range": "± 0.055980688522797965"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 203.79010681311289,
            "unit": "ns",
            "range": "± 1.9232741645948424"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 1008.4010340372721,
            "unit": "ns",
            "range": "± 18.124600866464977"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 21.030412058035534,
            "unit": "ns",
            "range": "± 0.019712516479984277"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 11.155991638700167,
            "unit": "ns",
            "range": "± 0.009286414468622776"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 7.319321239988009,
            "unit": "ns",
            "range": "± 0.09091510642174946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 23.992173582315445,
            "unit": "ns",
            "range": "± 0.03654799179123765"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 116.2198220094045,
            "unit": "ns",
            "range": "± 0.8743437461103704"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.6676280957957109,
            "unit": "ns",
            "range": "± 0.009253614405341878"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 0.6738271589080492,
            "unit": "ns",
            "range": "± 0.0019687217140674338"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.34109191969037056,
            "unit": "ns",
            "range": "± 0.0073117605032272945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 14.608234723409018,
            "unit": "ns",
            "range": "± 0.0457653571568262"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 0.6716952013472716,
            "unit": "ns",
            "range": "± 0.0042802817129047365"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0376999067763488,
            "unit": "ns",
            "range": "± 0.015100502791336108"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 27.10108458995819,
            "unit": "ns",
            "range": "± 0.06444607223414979"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 2.323275809486707,
            "unit": "ns",
            "range": "± 0.03430051139211323"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 34.09720899661382,
            "unit": "ns",
            "range": "± 0.04410249803383742"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 584.227944056193,
            "unit": "ns",
            "range": "± 1.9142765894149725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 113.17673261960347,
            "unit": "ns",
            "range": "± 2.0257895526301666"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 4454.607897440593,
            "unit": "ns",
            "range": "± 29.611651491135095"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 899.0946890513102,
            "unit": "ns",
            "range": "± 5.864097534186138"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 43724.70145670573,
            "unit": "ns",
            "range": "± 663.5822679552846"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 46.06500371297201,
            "unit": "ns",
            "range": "± 0.20904321230061385"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 56.723572651545204,
            "unit": "ns",
            "range": "± 0.08500361712736908"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 38.595479826132454,
            "unit": "ns",
            "range": "± 0.3247062812411927"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 203.83540074030557,
            "unit": "ns",
            "range": "± 0.1830877638697993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 83.84144310156505,
            "unit": "ns",
            "range": "± 0.39131210396168253"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 113.87462902069092,
            "unit": "ns",
            "range": "± 1.9299928459909539"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 371.83054129282635,
            "unit": "ns",
            "range": "± 1.038958242920374"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 490.88645458221436,
            "unit": "ns",
            "range": "± 2.5629307235738987"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 362.5822877883911,
            "unit": "ns",
            "range": "± 1.3852689039309234"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 1545.9223906199138,
            "unit": "ns",
            "range": "± 26.562319756948185"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 520.6525789896647,
            "unit": "ns",
            "range": "± 1.57410047947507"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 788.2705907821655,
            "unit": "ns",
            "range": "± 5.409979364748574"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 5710.620623270671,
            "unit": "ns",
            "range": "± 42.136861237961426"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 6507.84061940511,
            "unit": "ns",
            "range": "± 57.28261596583945"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 3959.3111012776694,
            "unit": "ns",
            "range": "± 15.677875707483445"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 20893.971201578777,
            "unit": "ns",
            "range": "± 200.2463074155544"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 7078.1406326293945,
            "unit": "ns",
            "range": "± 25.399553171938315"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 13150.38370259603,
            "unit": "ns",
            "range": "± 127.21574234188675"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "committer": {
            "name": "Kai Orion",
            "username": "kai-orion",
            "email": "bre97.web@gmail.com"
          },
          "id": "f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195",
          "message": "ci: fix analyzer deps.json race and AOT global property leak",
          "timestamp": "2026-11-15T03:53:24Z",
          "url": "https://github.com/sandlada/RopSharp/commit/f0e401e3d6cc152b49ceb32aa6bd9e0510fd5195"
        },
        "date": 1797672732940,
        "tool": "benchmarkdotnet",
        "benches": [
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Completed",
            "value": 29.60849642753601,
            "unit": "ns",
            "range": "± 1.0695175147299805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_Pending",
            "value": 1152.8969389597576,
            "unit": "ns",
            "range": "± 27.08146105159688"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Completed",
            "value": 32.110772520303726,
            "unit": "ns",
            "range": "± 0.559468802423308"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.BindOkAsync_Pending",
            "value": 1273.8515402475994,
            "unit": "ns",
            "range": "± 16.05849555260933"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapErrAsync_OnErr",
            "value": 38.06822091341019,
            "unit": "ns",
            "range": "± 1.3644820314004"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.AsyncBenchmarks.MapOkAsync_OnErr",
            "value": 25.404403348763783,
            "unit": "ns",
            "range": "± 0.2394334809410263"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 16)",
            "value": 18.392517467339832,
            "unit": "ns",
            "range": "± 0.3257243009194079"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 16)",
            "value": 19.660463740428288,
            "unit": "ns",
            "range": "± 0.0766203260452531"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 16)",
            "value": 8.246779923637709,
            "unit": "ns",
            "range": "± 0.1649146599126176"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 16)",
            "value": 31.62577513853709,
            "unit": "ns",
            "range": "± 0.5297250336260746"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 16)",
            "value": 26.507508531212807,
            "unit": "ns",
            "range": "± 0.5006956131498239"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 256)",
            "value": 204.7128732999166,
            "unit": "ns",
            "range": "± 6.69687173723902"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 256)",
            "value": 199.53346530596414,
            "unit": "ns",
            "range": "± 2.473142004536345"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 256)",
            "value": 23.959632724523544,
            "unit": "ns",
            "range": "± 0.3695085670245658"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 256)",
            "value": 262.6339817047119,
            "unit": "ns",
            "range": "± 8.74201643471373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 256)",
            "value": 304.19730679194134,
            "unit": "ns",
            "range": "± 1.7625490101186427"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Values_AllSome(N: 4096)",
            "value": 4121.735542297363,
            "unit": "ns",
            "range": "± 15.119836003322948"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_AllSome(N: 4096)",
            "value": 2735.3581186930337,
            "unit": "ns",
            "range": "± 11.529965723742198"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Sequence_HalfNone(N: 4096)",
            "value": 227.3901298046112,
            "unit": "ns",
            "range": "± 1.316597649831285"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.Traverse_AllSome(N: 4096)",
            "value": 3385.238873799642,
            "unit": "ns",
            "range": "± 132.0470315830253"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.CollectionBenchmarks.ToSingleError_FromValidation(N: 4096)",
            "value": 4185.215749104817,
            "unit": "ns",
            "range": "± 25.445777495831376"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnRight",
            "value": 0.040088290348649025,
            "unit": "ns",
            "range": "± 0.002964001718607649"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.MapRight_OnLeft",
            "value": 0.2823212494452794,
            "unit": "ns",
            "range": "± 0.007523206421335449"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Swap_OnRight",
            "value": 0,
            "unit": "ns",
            "range": "± 0"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.Match_OnRight",
            "value": 0.43172791972756386,
            "unit": "ns",
            "range": "± 0.017423661250400086"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EitherBenchmarks.ToResult_OnLeft",
            "value": 6.57452529668808,
            "unit": "ns",
            "range": "± 0.07904384886228571"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_SameValue",
            "value": 1.4530348466237386,
            "unit": "ns",
            "range": "± 0.009070410348896272"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_Equals_Different",
            "value": 1.4276054814656576,
            "unit": "ns",
            "range": "± 0.009766900399636626"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_GetHashCode",
            "value": 1.5640483462015788,
            "unit": "ns",
            "range": "± 0.009550159023447443"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_SameValue",
            "value": 0.5508993860880534,
            "unit": "ns",
            "range": "± 0.0042072632825535805"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_Equals_None",
            "value": 0.37310227648417155,
            "unit": "ns",
            "range": "± 0.006623387053308058"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_GetHashCode",
            "value": 1.0844049994150797,
            "unit": "ns",
            "range": "± 0.007211676844555048"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_Equals_SameValue",
            "value": 1.4615591061909994,
            "unit": "ns",
            "range": "± 0.007884543476539078"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_GetHashCode",
            "value": 1.5708358084360758,
            "unit": "ns",
            "range": "± 0.005688067788058648"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Result_ToString",
            "value": 26.20474147796631,
            "unit": "ns",
            "range": "± 0.6169871119139896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Option_ToString",
            "value": 0.29127060365676877,
            "unit": "ns",
            "range": "± 0.003658321045827761"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.EqualityBenchmarks.Either_ToString",
            "value": 21.163256247838337,
            "unit": "ns",
            "range": "± 0.5557118548038896"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnSome",
            "value": 0.5240776621500651,
            "unit": "ns",
            "range": "± 0.01344754506806712"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.BindSome_OnSome",
            "value": 0.5530393126805624,
            "unit": "ns",
            "range": "± 0.009850316734258173"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.MapSome_OnNone",
            "value": 0.4840800126393636,
            "unit": "ns",
            "range": "± 0.0030337111564824786"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Filter_OnSome",
            "value": 0.5923000453313191,
            "unit": "ns",
            "range": "± 0.0036341977597559153"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.OptionBenchmarks.Match_OnSome",
            "value": 0.6472807458241779,
            "unit": "ns",
            "range": "± 0.004145743010221348"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Success",
            "value": 8.731648142139116,
            "unit": "ns",
            "range": "± 0.023545478619122463"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_Failure",
            "value": 107.31913952032725,
            "unit": "ns",
            "range": "± 2.880612959562455"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Int_LongFailure",
            "value": 646.2618494033813,
            "unit": "ns",
            "range": "± 39.99215778369064"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Long_Success",
            "value": 15.005034799377123,
            "unit": "ns",
            "range": "± 0.26659138620243616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Success",
            "value": 7.673558905720711,
            "unit": "ns",
            "range": "± 0.10789121521328618"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.TryParse_Int_Failure",
            "value": 5.33003581315279,
            "unit": "ns",
            "range": "± 0.10560925889537101"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_Guid_Success",
            "value": 19.736466134587925,
            "unit": "ns",
            "range": "± 0.026753325210929477"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ParsingBenchmarks.Parse_DateTime_Success",
            "value": 85.71706477801006,
            "unit": "ns",
            "range": "± 1.3318156826011258"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnOk",
            "value": 0.7723562642931938,
            "unit": "ns",
            "range": "± 0.015929730896907093"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.BindOk_OnOk",
            "value": 5.866378319760163,
            "unit": "ns",
            "range": "± 0.06470758532614847"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapOk_OnErr",
            "value": 0.16982444934546947,
            "unit": "ns",
            "range": "± 0.02671733877057358"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.MapErr_OnErr",
            "value": 7.881806507706642,
            "unit": "ns",
            "range": "± 0.11132626174341179"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Match_OnOk",
            "value": 1.0820523376266162,
            "unit": "ns",
            "range": "± 0.00710263720068304"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.ResultBenchmarks.Validate_Two",
            "value": 1.0369181608160336,
            "unit": "ns",
            "range": "± 0.035660644254674946"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1)",
            "value": 12.833085894584656,
            "unit": "ns",
            "range": "± 0.27079565028601904"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1)",
            "value": 1.1107538615663846,
            "unit": "ns",
            "range": "± 0.12542558878337468"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 10)",
            "value": 15.576114416122437,
            "unit": "ns",
            "range": "± 0.35732709576117616"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 10)",
            "value": 314.05486885706586,
            "unit": "ns",
            "range": "± 3.5767307958046373"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 100)",
            "value": 42.140113512674965,
            "unit": "ns",
            "range": "± 1.4055391063101257"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 100)",
            "value": 2410.517664591471,
            "unit": "ns",
            "range": "± 48.11171269342633"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine_CopyOnly_LowerBound(N: 1000)",
            "value": 303.24410820007324,
            "unit": "ns",
            "range": "± 9.86739870190046"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.RopErrorBenchmarks.Combine(N: 1000)",
            "value": 23351.870071411133,
            "unit": "ns",
            "range": "± 563.9267673842127"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 16)",
            "value": 16.84557984272639,
            "unit": "ns",
            "range": "± 0.43648720114754425"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 16)",
            "value": 22.818080067634583,
            "unit": "ns",
            "range": "± 0.23709761987490824"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 16)",
            "value": 14.97327670454979,
            "unit": "ns",
            "range": "± 0.4073479756512993"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 16)",
            "value": 101.52251434326172,
            "unit": "ns",
            "range": "± 4.0978593056845725"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 16)",
            "value": 38.896798153718315,
            "unit": "ns",
            "range": "± 0.16672143704141554"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 16)",
            "value": 47.0291109085083,
            "unit": "ns",
            "range": "± 0.7049103793786022"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 256)",
            "value": 190.25727208455405,
            "unit": "ns",
            "range": "± 4.796948100468729"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 256)",
            "value": 251.1063538392385,
            "unit": "ns",
            "range": "± 3.622073674579473"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 256)",
            "value": 124.37140949567159,
            "unit": "ns",
            "range": "± 1.3532318131482794"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 256)",
            "value": 856.870335261027,
            "unit": "ns",
            "range": "± 17.254793822782826"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 256)",
            "value": 267.1432002385457,
            "unit": "ns",
            "range": "± 3.5274897072817475"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 256)",
            "value": 288.0767520268758,
            "unit": "ns",
            "range": "± 3.608031355880252"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_Manual_AllOk(N: 4096)",
            "value": 3206.031649271647,
            "unit": "ns",
            "range": "± 222.4051029322961"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_AllOk(N: 4096)",
            "value": 4193.333229064941,
            "unit": "ns",
            "range": "± 96.40362333706284"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Sequence_ErrorAtMiddle(N: 4096)",
            "value": 1746.780918121338,
            "unit": "ns",
            "range": "± 12.006471018647803"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_AllErr(N: 4096)",
            "value": 11093.833643595377,
            "unit": "ns",
            "range": "± 67.15065212836497"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.SequenceValidation_HalfErr(N: 4096)",
            "value": 4178.942436218262,
            "unit": "ns",
            "range": "± 25.994351477827298"
          },
          {
            "name": "Sandlada.RopSharp.Benchmarks.SequenceBenchmarks.Partition_Half(N: 4096)",
            "value": 3793.7183952331543,
            "unit": "ns",
            "range": "± 44.11667892188457"
          }
        ]
      }
    ]
  }
}